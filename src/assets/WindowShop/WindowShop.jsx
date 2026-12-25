import  './WindowShop.scss';
//import WindowInfo from "../WindowInfo/WindowInfo";


function WindowShop() {
    return (
        <div className='windowShop'>
            <img  className='img-window'src="block 1/Layer 1 copy 1.png" alt="" />
            
            <div className='icon'>
                <img src="block 1/Property 1=VK.png" alt="" />
                <img src="block 1/Property 1=Twitter.png" alt="" />
                <img src="block 1/Property 1=Instagram.png" alt="" />
                <img src="block 1/Property 1=Faebook.png" alt="" />
                <img src="block 1/Property 1=OK.png" alt="" />
            </div>
            <button className='partners-btn'>СТАТЬ ПАРТНЁРОМ</button>

            <div className='phone'>
            <img src="block 1/Phone.png" alt="" />
            </div>

            <div className='banner-stock'>
                <span className='stock'>ТОЛЬКО ЛУЧШИЕ АКЦИИ</span>
            </div>
            {/*<div className='banner-polygon'>
                <img className="banner-img" src="/block 1/Polygon 1.png" alt="" />
            </div>*/}

            <div className='shopguide-icon'>
                <span className='text-shop'>SHOPGUIDE</span>
                <img  className="img-download" src="block 1/Group 1.png" alt="" />
            </div>

             <button className='btn-app'>
                <img  src="block 1/Vector.png" alt="" />
                <div className='btn-text'>
                    <span className="btn-subtitle">Download on the</span>
                    <span className="btn-title">App Store</span>  
                    </div>
            </button>

            <button className='btn-play'>
                <img src="block 1/Group.png" alt="" />
                <div className='btn-info'>
                    <span className='subtitle'>GET IT ON</span>
                    <span className="text">Google Play</span>
                </div>
            </button>

            <button className='btn-down'>
                 <span className='down-subtitle'>ВНИЗ</span>
                <img src="block 1/Vector 1.png" alt="" />
                <span className='down-title'>ВНИЗ</span>
            </button>
            
            {/*<WindowInfo/>*/}
        </div>
    )
}

export default WindowShop;
