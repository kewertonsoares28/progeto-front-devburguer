import styled from 'styled-components';
import BannerHamburger from '../../assets/Banner-Hamburger.svg';
import Banckground from '../../assets/background.svg';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #f0f0f0;

  background:
    linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)),
    url('${Banckground}');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  min-height: 100vh;
`;

export const Banner = styled.div`
  display: flex;
  justify-content: baseline;
  align-items: center;
  height: 480px;
  width: 100%;
  position: relative;

  background: url('${BannerHamburger}') no-repeat;
  background-position: center;
  background-color: #1f1f1f;
  background-size: cover;

  h1 {
    font-family: 'Road Rage', sans-serif;
    font-size: 80px;
    line-height: 65px;
    color: #ffff;
    position: absolute;

    right: 20%;
    top: 30%;

    span {
      display: block;
      color: #ffff;
      font-size: 20px;
    }
  }
`;

export const CategoryMenu = styled.div`
  display: flex;
  justify-content: center;
  gap: 50px;
  margin-top: 30px;
`;

export const CategoryButton = styled(Link)`
  text-decoration: none;
  cursor: pointer;
  background: none;
  color: ${(props) => (props.$isActiveCategory ? '#9758a6' : '#696969')};
  font-size: 24px;
  font-weight: 500;
  padding-bottom: 5px;
  line-height: 20px;
  border: none;
  border-bottom: ${(props) => props.$isActiveCategory && '3px solid #9758a6'};
`;

export const ProductsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 40px;
  gap: 60px;
  justify-content: center;
  max-width: 1280px;
  margin: 50px auto;
`;

export const ButtonHomeBack = styled.button`
  background-color: #9758a6;
  color: #fff;
  border: none;
  border-radius: 8px;
  width: 120px;
  height: 40px;
  cursor: pointer;
  font-family: 'Road Rage', sans-serif;
  font-size: 18px;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  position: relative;
  margin-top: 10px;

  &:hover {
    background-color: #8c7a91ff;
    transform: scale(1.05);
  }

  span {
    display: inline-block;
    animation: bounce 1s infinite;
  }

  @keyframes bounce {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-8px);
    }
  }
`;
