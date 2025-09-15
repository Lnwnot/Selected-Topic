import React from "react";

export default function FromText() {
    const textPswd = React.useRef() 
    const textPswd2 = React.createRef()

    const onBlurPassword=()=>{
        let pswd = textPswd.current.value
        if (pswd!=="&&!pswd.match(/^[0-9a-zA-Z]+$/)) {
            textPswd.current.value=")
            alert('ต้องเป็น 0-9 หรือ a-z หรือ A-Z เท่านั้น')
    }
    
}

const onBlurPassword2 = () => {
    if (textPswd.current.value !== textPswd2.current.value) {
        textPswd2.current.value = ''
        alert('รหัสผ่านทั้งสองช่องไม่ตรงกัน')
    }
}

return (
    <div className="mt-4 mx-auto p-3 rounded"
    style={{ width:'400px',background:'#cee'}}>
        <form>
            <div className="form-group mb-2">
                <label htmlFor="login">ชื่อผู้ใช้(Login)</label>
                <input type="text" id 
            </div>
        </form>
    </div>
)

