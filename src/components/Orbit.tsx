import './Orbit.css'
function Orbit() {
    return (
        <div className="orbit-container">
            <div className='orbit-outer-show'>

            </div>
            <div className='orbit-outer orbit-none'>
                <div className='circle circle-outer-1'><img src="/javascript.png" alt="" /></div>
                <div className='circle circle-outer-2'><img src="/react.png" alt="" /></div>

            </div>
              <div className='orbit-inner-show'>

            </div>
            <div className='orbit-inner orbit-none'>
                <div className='circle circle-inner-1'><img src="/html5.png" alt="" /></div>
                <div className='circle circle-inner-2'><img src="/css.png" alt="" /></div>

            </div>
            <div className='planet'>
                <img style={{width:"50%",height:"50%"}} src="/logo.png" alt="" />
            </div>
        </div>

    )
}

export default Orbit