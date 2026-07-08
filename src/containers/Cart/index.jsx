import Logo from '../../assets/logo 3.svg';
import { CartItems, CartResume } from '../../components';
import { Content, Title, Banner, Container } from './styles';

export function Cart() {
  return (
    <Container>
      <Banner>
        <img src={Logo} alt="logo devburger" />
      </Banner>
      <Title>Checkout - pedido</Title>
      <Content>
        <CartItems />
        <CartResume />
      </Content>
    </Container>
  );
}
