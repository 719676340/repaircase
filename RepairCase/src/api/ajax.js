import axios from 'axios'
import QS from 'qs';

const URL='http://127.0.0.1:8980'

axios.defaults.baseURL=URL

export function get(url, params){
  return new Promise((resolve, reject) =>{   
    axios.get(url,{params:params}).then(res => {
      resolve(res);
    }).catch(err =>{
      reject(err)        
  })   
});}

export function post(url, data, config = {}) {    
  return new Promise((resolve, reject) => {
    // 如果不是 FormData，则使用 qs.stringify 处理数据
    const processedData = data instanceof FormData ? data : QS.stringify(data)
    
    axios.post(url, processedData, config)        
    .then(res => {            
      resolve(res);        
    })        
    .catch(err => {            
      reject(err)        
    })    
  });
}