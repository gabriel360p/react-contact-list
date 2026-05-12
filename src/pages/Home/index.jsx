import {
  DivContactsInfos,
  Container,
  Main,
  Header,
  TitleContainer,
  Title,
  SearchInput,
  FormCard,
  FormTitle,
  FormGrid,
  InputContainer,
  Label,
  Input,
  ButtonArea,
  PrimaryButton,
  ContactsSection,
  SectionHeader,
  SectionTitle,
  ContactCount,
  ContactsGrid,
  ContactCard,
  ContactAvatar,
  ContactInfo,
  CardActions,
  DeleteButton,
} from "./style";

import { useState, useRef, useEffect } from "react";

function Home() {
  const storage = "ContactsApp";

  const [contactsSearch, setContactsSearch] = useState([]);

  const [contacts, setContacts] = useState(() => {
    return localStorage.getItem(storage)
      ? JSON.parse(localStorage.getItem(storage))
      : [];
  });

  const searchInput = useRef();

  const email = useRef();
  const name = useRef();
  const number = useRef();

  function erase(id) {
    let data = contacts.filter((contact) => contact.id !== id);
    if (contactsSearch) {
      let data = contactsSearch.filter((contact) => contact.id !== id);
      setContactsSearch(data);
    }

    setContacts(data);
  }

  function handleUpdate(e, id, field) {
    setContacts((prev) => {
      return prev.map((contact) => {
        if (contact.id === id) {
          return {
            ...contact,
            [field]: e.target.value,
          };
        }

        return contact;
      });
    });

    if (contactsSearch) {
      setContactsSearch((prev) => {
        return prev.map((contact) => {
          if (contact.id === id) {
            return {
              ...contact,
              [field]: e.target.value,
            };
          }

          return contact;
        });
      });
    }
  }

  // function handleUpdateSearch(e, id, field) {
  //   setContactsSearch((prev) => {
  //     return prev.map((contact) => {
  //       if (contact.id === id) {
  //         return {
  //           ...contact,
  //           [field]: e.target.value,
  //         };
  //       }

  //       return contact;
  //     });
  //   });
  // }
  function search() {
    if (searchInput.current.value.trim()) {
      let results = contacts.filter((contact) =>
        contact.name
          .toLowerCase()
          .includes(searchInput.current.value.toLowerCase().trim()),
      );

      setContactsSearch(results);
    } else {
      setContactsSearch([]);
    }
  }

  function add() {
    if (!email.current.value || !number.current.value || !name.current.value) {
      return console.log("Todos os dados devem ser informados");
    }

    if (
      contacts.find(
        (contact) =>
          contact.email === email.current.value ||
          contact.number === number.current.value,
      )
    ) {
      return alert("Email ou número já salvo");
    }

    let contactCurrent = {
      id: Date.now(),
      email: email.current.value,
      name: name.current.value,
      number: number.current.value,
    };

    setContacts((prev) => [...prev, contactCurrent]);
  }

  useEffect(() => {
    localStorage.setItem(storage, JSON.stringify(contacts));
  }, [contacts]);

  return (
    <Container>
      <Main>
        <Header>
          <TitleContainer>
            <Title>Minha Lista de Contatos</Title>
          </TitleContainer>

          <SearchInput
            onChange={search}
            ref={searchInput}
            placeholder="Buscar contato..."
          />
        </Header>

        <FormCard>
          <FormTitle>Novo Contato</FormTitle>

          <FormGrid>
            <InputContainer>
              <Label>Nome</Label>

              <Input type="text" ref={name} placeholder="Digite o nome" />
            </InputContainer>

            <InputContainer>
              <Label>Telefone</Label>

              <Input type="number" ref={number} placeholder="000000000" />
            </InputContainer>

            <InputContainer>
              <Label>Email</Label>

              <Input type="email" ref={email} placeholder="email@email.com" />
            </InputContainer>
          </FormGrid>

          <ButtonArea>
            <PrimaryButton type="button" onClick={add}>
              Salvar Contato
            </PrimaryButton>
          </ButtonArea>
        </FormCard>

        <ContactsSection>
          <SectionHeader>
            <SectionTitle>Contatos</SectionTitle>

            <ContactCount>{contacts.length}</ContactCount>
          </SectionHeader>

          {/* RESULTADO DA BUSCA */}
          <SectionTitle>Resultado da Busca</SectionTitle>
          <DivContactsInfos>
            <ContactsGrid>
              {contactsSearch
                ? contactsSearch.map((contactsSearch) => (
                    <ContactCard key={contactsSearch.id}>
                      <>{contactsSearch.name.charAt(0).toUpperCase()}</>

                      <contactsSearchInfo>
                        <Input
                          value={contactsSearch.name}
                          onChange={(e) =>
                            handleUpdate(e, contactsSearch.id, "name")
                          }
                        />

                        <Input
                          value={contactsSearch.email}
                          onChange={(e) =>
                            handleUpdate(e, contactsSearch.id, "email")
                          }
                        />

                        <Input
                          type="number"
                          value={contactsSearch.number}
                          onChange={(e) =>
                            handleUpdate(e, contactsSearch.id, "number")
                          }
                        />
                      </contactsSearchInfo>

                      <CardActions>
                        <DeleteButton onClick={() => erase(contactsSearch.id)}>
                          <i className="fa-solid fa-trash"></i>
                        </DeleteButton>
                      </CardActions>
                    </ContactCard>
                  ))
                : ""}
            </ContactsGrid>

            {/* CONTATOS SALVOS */}
            <ContactsGrid>
              {contacts.length === 0
                ? "Nenhum contato encontrado"
                : contacts.map((contact) => (
                    <ContactCard key={contact.id}>
                      <ContactAvatar>
                        {contact.name.charAt(0).toUpperCase()}
                      </ContactAvatar>

                      <ContactInfo>
                        <Input
                          value={contact.name}
                          onChange={(e) => handleUpdate(e, contact.id, "name")}
                        />

                        <Input
                          value={contact.email}
                          onChange={(e) => handleUpdate(e, contact.id, "email")}
                        />

                        <Input
                          type="number"
                          value={contact.number}
                          onChange={(e) =>
                            handleUpdate(e, contact.id, "number")
                          }
                        />
                      </ContactInfo>

                      <CardActions>
                        <DeleteButton onClick={() => erase(contact.id)}>
                          <i className="fa-solid fa-trash"></i>
                        </DeleteButton>
                      </CardActions>
                    </ContactCard>
                  ))}
            </ContactsGrid>
          </DivContactsInfos>
        </ContactsSection>
      </Main>
    </Container>
  );
}

export default Home;
