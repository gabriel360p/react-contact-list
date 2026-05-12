import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #0f172a;
  display: flex;
  color: white;
  font-family: sans-serif;
`;

export const Sidebar = styled.aside`
  width: 280px;
  background: #111827;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  border-right: 1px solid #1e293b;
`;

export const LogoArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Logo = styled.h1`
  font-size: 2rem;
  font-weight: bold;
`;

export const LogoDescription = styled.p`
  color: #94a3b8;
  line-height: 1.4;
`;

export const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const MenuItem = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 12px;
  background: ${(props) => (props.active ? "#2563eb" : "#1e293b")};
  color: white;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #2563eb;
  }
`;

export const InfoCard = styled.div`
  margin-top: auto;
  background: #1e293b;
  border-radius: 16px;
  padding: 1.5rem;
`;

export const InfoTitle = styled.p`
  color: #94a3b8;
`;

export const InfoNumber = styled.h2`
  margin-top: 0.5rem;
  font-size: 2rem;
`;

export const Main = styled.main`
  flex: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
`;

export const Subtitle = styled.p`
  color: #94a3b8;
`;

export const SearchInput = styled.input`
  max-width: 320px;
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: none;
  outline: none;
  background: #1e293b;
  color: white;
`;

export const FormCard = styled.div`
  background: #111827;
  border-radius: 24px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const FormTitle = styled.h2`
  font-size: 1.5rem;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Label = styled.label`
  color: #94a3b8;
`;

export const Input = styled.input`
  padding: 1rem;
  border-radius: 12px;
  border: none;
  outline: none;
  background: #1e293b;
  color: white;
`;

export const ButtonArea = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const PrimaryButton = styled.button`
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 12px;
  background: #2563eb;
  color: white;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const SecondaryButton = styled.button`
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 12px;
  background: #1e293b;
  color: white;
  cursor: pointer;
`;

export const ContactsSection = styled.section`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 1.5rem;
  /* background-color: red; */
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SectionTitle = styled.h2`
  font-size: 1.8rem;
`;

export const ContactCount = styled.span`
  color: #94a3b8;
`;

export const DivContactsInfos = styled.div`
  display: grid;
 justify-content: center;

  grid-template-columns: repeat(2, 1fr);

  @media screen and (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ContactsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ContactCard = styled.div`
  background: #111827;
  border-radius: 20px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: center;
`;

export const ContactAvatar = styled.div`
  min-width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #2563eb;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
`;

export const ContactInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

export const ContactName = styled.h3`
  font-size: 1.2rem;
`;

export const ContactEmail = styled.p`
  color: #94a3b8;
`;

export const ContactPhone = styled.p`
  color: #94a3b8;
`;

export const CardActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const EditButton = styled.button`
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 10px;
  background: #2563eb;
  color: white;
  cursor: pointer;
`;

export const DeleteButton = styled.button`
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 10px;
  background: #dc2626;
  color: white;
  cursor: pointer;
`;
