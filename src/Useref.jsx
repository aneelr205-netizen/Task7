import React,{useState, useRef} from 'react'

export default function Useref() {
       const [newProduct,setNewProduct] = useState(true);
       const [imageURL, setImageURL] = useState("");
       const imgRef = useRef(0);

       const handleImg = (e) => {
        const file = e.target.files[0];
        if (file) {
            const preview = URL.createObjectURL(file);
            setImageURL(preview);
            setNewProduct(false);

        }
       }



  return (
    <div>
      <nav>
        <input type = "file" ref={imgRef} onChange={handleImg}/>

        {newProduct ? (
            <div onClick={() => imgRef.current.click()}
            className= "image-container" style={{width:"300px",height:"300px",backgroundColor:"orange", cursor:"pointer", textAlign:"center",paddingtop:"100px"}}>Upload image
            </div>
        ): (
            <img 
            onClick={() => imgRef.current.click()}
                 src = {imageURL}
                 className= "org-image"/>
        )}
      </nav>
    </div>
  )
}
