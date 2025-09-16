import React from "react";

function About(){
    return(
        <>
  <div class="breadcrumb-area bg-image-3 ptb-150">
            <div class="container">
                <div class="breadcrumb-content text-center">
                <div class="product-content text-left">
					<h3>ABOUT US</h3>
                    <ul> 
                        <li><a href="home">Home</a></li>
                        <li class="active">About us </li>
                    </ul>
                    </div>
                </div>
            </div>
        </div>
          <div class="about-us-area pt-100 pb-100">
            <div class="container">
                <div class="row">
                    <div class="col-lg-6 col-md-12 d-flex align-items-center">
                        <div class="overview-content-2">
							<h4>Welcome To</h4>
                            <h2>Our Clothing Store!</h2>
                            <p class="peragraph-blog" style={{textAlign:"justify"}}>
                        Discover the perfect blend of tradition and trend at our clothing store. We offer a curated collection of stylish outfits that bring out your unique personality.
                        From casual wear to festive attire, our garments are designed with quality, comfort, and elegance in mind.
                        Whether you're dressing for a special occasion or upgrading your everyday wardrobe, we have something for everyone.
                    </p>
                            <div class="overview-btn mt-40">
                                
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6 col-md-12">
                        <div class="overview-img text-center">
                            <a href="#">
                                <img src="assets/img/blog/img1.jpg"/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}
export default About;