import { services } from '../constants'
import Container from '../ui/Container'
import {Card,CardHeader,CardBody,CardFooter} from "../ui/Card"
import Button from '../ui/Button'

const ServicesPreview = () => {
  return (
    <>
     <Container>
        <h1 className='font-modern-negra text-3xl lg:text-5xl text-center p-1 my-15'>Featured services</h1>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-black">
            {services.map((service)=>(
              <Card key={service.id} className='p-2 my-12'>
                  <CardHeader className='mt-3 p-1 text-center font-bold font-modern-negra text-2xl'>
                      {service.title}
                  </CardHeader>
                  <CardBody className='p-2'>
                    <img src={service.image} alt={service.title} srcset="" />
                    <hr />
                    <p className='mt-3'>{service.benefit}</p>
                  </CardBody>
                  <CardFooter className='flex justify-center'>
                    <Button size='sm' variant='leethy'>Explore Services</Button>
                  </CardFooter>
              </Card>  
            ))}
        </div>
     </Container>
    </>
  )
}

export default ServicesPreview