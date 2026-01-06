import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import { Container, Row, Col } from 'react-bootstrap';
const Banner = () => {
    return (
        <div>
            <Container fluid >
                <Row className='justify-content-center align-items-center'>
                    <Col lg={8}>
                        <Carousel>
                            <Carousel.Item interval={2000}>
                                <img className="d-block w-100" src={require('../assets/one.jpeg')} alt="first slide" />
                                {/* <ExampleCarouselImage text="First slide" /> */}
                                <Carousel.Caption>
                                    <h3>Margherita</h3>
                                    <p className='d-none d-sm-block'>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                                </Carousel.Caption>
                            </Carousel.Item>
                            <Carousel.Item interval={2000}>
                                <img className="d-block w-100" src={require('../assets/two.jpeg')} alt="second slide" />
                                {/* <ExampleCarouselImage text="Second slide" /> */}
                                <Carousel.Caption>
                                    <h3>Cheese Pizza</h3>
                                    <p className='d-none d-sm-block'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                                </Carousel.Caption>
                            </Carousel.Item>
                            <Carousel.Item interval={2000}>
                                <img className="d-block w-100" src={require('../assets/three.jpeg')} alt="third slide" />
                                {/* <ExampleCarouselImage text="Third slide" /> */}
                                <Carousel.Caption>
                                    <h3>Pepporoni</h3>
                                    <p className='d-none d-sm-block'>
                                        Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>
                        </Carousel>
                    </Col>
                </Row>
                <div className="text-center">
                    <h2 className="display-5 mt-3">Pizza for Every Occasion!</h2>
                    <p className="lead text-muted">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
                </div>
            </Container>
        </div>
    )
}

export default Banner