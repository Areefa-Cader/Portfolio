import { Container, Row, Col } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import skill1 from "../assets/img/skill-web.png";
import skill2 from "../assets/img/user.png";
import skill3 from "../assets/img/skill-wireframe.png";
import skill4 from "../assets/img/skill-design.png";

export const Skills = () =>{
    const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};

return (
    <section className="skill" id="skills">
        <Container>
            <Row>
                <Col>
                    <div className="skill-bx">
                        <h2>
                            Skills
                        </h2>
                        <p>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                        when an unknown printer took a galley of type and scrambled it to make a type specimen book.   
                        </p>
                        <Carousel responsive={responsive} infinite={true} className="Skill-slider">
                            <div className="item">
                                <img src={skill1} alt="image" />
                                <h5>Web Development</h5>
                            </div>

                            <div className="item">
                                <img src={skill2} alt="image" />
                                <h5>User Research</h5>
                            </div>

                            <div className="item">
                                <img src={skill3} alt="image" />
                                <h5>Wireframe Prototype</h5>
                            </div>

                            <div className="item">
                                <img src={skill2} alt="image" />
                                <h5>Prototyping</h5>
                            </div>

                            <div className="item">
                                <img src={skill4} alt="image" />
                                <h5>Visual Design</h5>
                            </div>

        
                        </Carousel>
                    </div>
                </Col>
            </Row>
        </Container>
    </section>
)
    
}