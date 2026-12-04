---
name: expo-data-fetching
description: Use this skill when implementing API calls, network state handling, caching, pagination, offline persistence, and authentication in Expo applications.
---

# Expo Data Fetching — TanStack Query, Caching & Offline Patterns

This skill guides the implementation of reliable, offline-aware, and performant data fetching in Expo apps.

---

## 1. The 4 Mandatory UI States

Every data-driven screen must handle and render 4 distinct states explicitly:

1. **Loading:** Show a skeleton loader or native loading spinner. Never show an empty or blank screen during initial fetch.
2. **Error:** Display an informative error message, retry trigger button, and log to telemetry.
3. **Empty:** Display a helpful empty state illustration/explanation and an action button (e.g. "Create your first item"). **Never flash empty state while the query is in `isPending` / `isLoading` status!**
4. **Content (Success):** Render the actual data list or view.

---

## 2. Server State with TanStack Query (React Query)

TanStack Query is the recommended solution for managing server state, caching, and background refetching:

```tsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { View, Text, FlatList, ActivityIndicator, Pressable, StyleSheet } from 'react-native';

interface Post {
  id: string;
  title: string;
}

async function fetchPosts(): Promise<Post[]> {
  const response = await fetch('https://api.example.com/posts');
  if (!response.ok) {
    throw new Error('Failed to load posts');
  }
  return response.json();
}

export function PostsScreen() {
  const { data: posts, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{(error as Error).message}</Text>
        <Pressable onPress={() => refetch()} style={styles.retryButton}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>No posts found</Text>
        <Text style={styles.emptySub}>Check back later or add your first post.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.postItem}>
          <Text style={styles.postTitle}>{item.title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  errorText: { fontSize: 16, color: '#FF3B30', marginBottom: 12 },
  retryButton: { backgroundColor: '#007AFF', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  buttonText: { color: '#FFF', fontWeight: '600' },
  emptyTitle: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  emptySub: { fontSize: 14, color: '#8E8E93' },
  postItem: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#E5E5EA' },
  postTitle: { fontSize: 16 },
});
```

---

## 3. Secure Token Storage with `expo-secure-store`

Store access tokens, refresh tokens, and credentials in the device Keychain (iOS) / Keystore (Android):

```typescript
import * as SecureStore from 'expo-secure-store';

const AUTH_KEY = 'auth_session_token';

export async function saveAuthToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(AUTH_KEY, token, {
    keychainAccessible: SecureStore.WHEN_UNLOCKED,
  });
}

export async function getAuthToken(): Promise<string | null> {
  return await SecureStore.getItemAsync(AUTH_KEY);
}

export async function deleteAuthToken(): Promise<void> {
  await SecureStore.deleteItemAsync(AUTH_KEY);
}
```

---

## 4. Pull-to-Refresh & Connectivity

Always pair lists with `RefreshControl` and observe network connectivity via `@react-native-community/netinfo`:

```tsx
import { RefreshControl } from 'react-native';

<FlatList
  data={posts}
  refreshControl={
    <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
  }
  // ...
/>
```

---

## 5. Anti-Patterns to Avoid

- ❌ Storing API tokens in `AsyncStorage` (unencrypted; use `expo-secure-store`).
- ❌ Flashing empty states while the initial network request is still pending.
- ❌ Making un-cached raw `fetch` calls directly inside component `useEffect` without handling unmounting/cancellation (`AbortController`).
