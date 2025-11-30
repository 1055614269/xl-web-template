
let audio = new Audio();

/*
 * 播放MP3
 * */
export function audioPlay(mp3: string) {
  let audioPlay = new Audio();
  audioPlay.src = mp3;
  audioPlay.play();
}

/*
 * 循环播放MP3
 * */
export function audioLoop(mp3: string) {
  audio.pause();
  audio = new Audio();
  audio.src = mp3;
  audio.loop = true;
  audio.play();
}

/*
 * 关闭MP3
 * */
export function audioStop() {
  audio.pause();
}

/*
 * getBaseFile64
 * */
export async function getBaseFile64(file: Blob) {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  }
  
  /**
   * 获取base64
   * @param file 
   * @param callback 
   */
  export async function getBase64(file: Blob, callback: any) {
    const reader = new FileReader();
    reader.addEventListener('load', async () => await callback(reader.result));
    reader.readAsDataURL(file);
  }
  
  /*
   *通过id 显示定位id所在位置
   * */
  export function naver(id: string) {
    var obj = document.getElementById(id);
    var oPos = obj?.offsetTop;
    document.documentElement.scrollTop = oPos || 0;
  }
  
  