import type { Post, PostPageQuery } from '/#/type/system/post'
import { http } from '@/utils/http/axios'
import { createPagingQueryUrl } from '@/utils/url'

const PREFIX = '/siview/platform/post'

export function getPostPage(data: PostPageQuery, pageInfo: PageHelperPageParams) {
  return http.request<PageHelperPageInfo<Post>>({
    url: createPagingQueryUrl(`${PREFIX}/page`, pageInfo),
    method: 'POST',
    data,
  })
}

export function listAllPosts(data: Partial<Post> = {}) {
  return http.request<Post[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

export function getAllPosts() {
  return http.request<Post[]>({
    url: `${PREFIX}/listAll`,
    method: 'GET',
  })
}

export function getPostDetail(id: number) {
  return http.request<Post>({
    url: `${PREFIX}/${id}`,
    method: 'GET',
  })
}

export function createPost(data: Post) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function updatePost(data: Post) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

export function deletePost(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

export function deletePostBatch(ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: ids,
  })
}

export function updatePostStatus(id: number, status: number) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    params: { id, status },
  })
}

export function getPostsByUserName(userName: string) {
  return http.request<Post[]>({
    url: `${PREFIX}/listByUserName/${userName}`,
    method: 'GET',
  })
}

export function checkPostNameUnique(postName: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkPostNameUnique`,
    method: 'GET',
    params: { postName },
  })
}

export function checkPostCodeUnique(postCode: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkPostCodeUnique`,
    method: 'GET',
    params: { postCode },
  })
}