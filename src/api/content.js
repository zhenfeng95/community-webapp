import axios from '@/utils/request'
import qs from 'qs'
import store from '@/store'

/**
 * 读取文章列表
 * @param {Object} options 读取文章列表接口参数
 */
const getList = (options) => {
    return axios.get('/v1/public/list?' + qs.stringify(options))
}

// 温馨提醒
const getTips = () => {
    return axios.get('/v1/public/tips')
}

// 本周热议
const getTop = () => {
    return axios.get('/v1/public/topWeek')
}

// 友情链接
const getLinks = () => {
    return axios.get('/v1/public/links')
}

// 图片上传接口
const uploadImg = (formData) => axios.post('/v1/content/uploadImg', formData)

// 发贴接口
const addPost = (data) => axios.post('/v1/content/wxAdd', { ...data })

// 获取文章详情
const getDetail = (tid) => {
    const token = store.state.user.token
    let headers = {}
    if (token !== '') {
        headers = {
            headers: {
                Authorization: 'Bearer ' + token
            }
        }
    }
    return axios.get('/v1/public/content/detail?tid=' + tid, headers)
}

// 更新文章，编辑帖子
const updatePost = (data) => axios.post('/v1/content/update', { ...data })

// 我的帖子列表
const getMyPosts = (data) =>
    axios.get('/v1/content/postAll?' + qs.stringify(data))

// 我的收藏列表
const getCollectList = (data) =>
    axios.get('/v1/content/getCollectList?' + qs.stringify(data))

// 我的收藏列表
const getPostHistory = (data) =>
    axios.get('/v1/content/getPostHistory?' + qs.stringify(data))

// 设置收藏 & 取消收藏
const addCollect = (data) => axios.post('/v1/content/setCollect', data)

export {
    getList,
    getTips,
    getTop,
    getLinks,
    uploadImg,
    addPost,
    getDetail,
    updatePost,
    getMyPosts,
    getCollectList,
    getPostHistory,
    addCollect
}
