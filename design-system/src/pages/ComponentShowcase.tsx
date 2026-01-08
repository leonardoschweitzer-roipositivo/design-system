import React, { useState } from 'react';
import {
  Button,
  Typography,
  Card,
  Badge,
  Label,
  Separator,
  Kbd,
  Input,
  Textarea,
  Checkbox,
  RadioGroup,
  Toggle,
  Alert,
  Progress,
  Skeleton,
  Spinner,
  Avatar,
  Accordion,
  Tabs,
  Collapsible,
  Breadcrumb,
  Pagination,
  Dialog,
  Tooltip,
  Slider,
  Table,
  Carousel,
  Select,
  Switch,
  Tag,
  Heading,
  Body,
} from '../components';
import './ComponentShowcase.css';

interface ComponentSection {
  id: string;
  title: string;
  description: string;
}

const sections: ComponentSection[] = [
  { id: 'buttons', title: 'Buttons', description: 'Botões com diferentes variações' },
  { id: 'forms', title: 'Forms', description: 'Componentes de formulário' },
  { id: 'feedback', title: 'Feedback', description: 'Componentes de feedback visual' },
  { id: 'layout', title: 'Layout', description: 'Componentes de layout e estrutura' },
  { id: 'navigation', title: 'Navigation', description: 'Componentes de navegação' },
  { id: 'data', title: 'Data Display', description: 'Componentes para exibir dados' },
  { id: 'overlays', title: 'Overlays', description: 'Componentes sobrepostos' },
  { id: 'typography', title: 'Typography', description: 'Componentes de texto' },
];

export const ComponentShowcase: React.FC = () => {
  const [activeSection, setActiveSection] = useState('buttons');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sliderValue, setSliderValue] = useState(50);
  const [selectValue, setSelectValue] = useState('option1');
  const [radioValue, setRadioValue] = useState('option1');
  const [toggleValue, setToggleValue] = useState(false);
  const [switchValue, setSwitchValue] = useState(false);

  const tableData = [
    { id: '1', name: 'João Silva', email: 'joao@example.com', status: 'Ativo' },
    { id: '2', name: 'Maria Santos', email: 'maria@example.com', status: 'Inativo' },
    { id: '3', name: 'Pedro Costa', email: 'pedro@example.com', status: 'Ativo' },
  ];

  const tableColumns = [
    { key: 'name', label: 'Nome' },
    { key: 'email', label: 'Email' },
    { key: 'status', label: 'Status' },
  ];

  const carouselItems = [
    <div style={{ fontSize: '2rem', color: '#007bff' }}>Slide 1</div>,
    <div style={{ fontSize: '2rem', color: '#28a745' }}>Slide 2</div>,
    <div style={{ fontSize: '2rem', color: '#dc3545' }}>Slide 3</div>,
  ];

  return (
    <div className="showcase">
      <header className="showcase__header">
        <div className="showcase__header-content">
          <h1 className="showcase__title">Design System</h1>
          <p className="showcase__subtitle">Uma biblioteca completa de componentes</p>
        </div>
      </header>

      <div className="showcase__container">
        <aside className="showcase__sidebar">
          <nav className="showcase__nav">
            <h3 className="showcase__nav-title">Componentes</h3>
            {sections.map((section) => (
              <button
                key={section.id}
                className={`showcase__nav-item ${activeSection === section.id ? 'showcase__nav-item--active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.title}
              </button>
            ))}
          </nav>
        </aside>

        <main className="showcase__content">
          {activeSection === 'buttons' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Button</h2>
                <p className="showcase__section-description">
                  Componente de botão com diferentes variações e tamanhos.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Primary Buttons">
                  <div className="showcase__demo-group">
                    <div className="showcase__demo-row">
                      <Button label="Small" size="small" variant="primary" />
                      <Button label="Medium" size="medium" variant="primary" />
                      <Button label="Large" size="large" variant="primary" />
                    </div>
                    <div className="showcase__demo-row">
                      <Button label="Disabled" size="medium" variant="primary" disabled />
                    </div>
                  </div>
                </Card>

                <Card title="Secondary Buttons">
                  <div className="showcase__demo-group">
                    <div className="showcase__demo-row">
                      <Button label="Secondary" size="medium" variant="secondary" />
                      <Button label="Disabled" size="medium" variant="secondary" disabled />
                    </div>
                  </div>
                </Card>

                <Card title="Outline Buttons">
                  <div className="showcase__demo-group">
                    <div className="showcase__demo-row">
                      <Button label="Outline" size="medium" variant="outline" />
                      <Button label="Disabled" size="medium" variant="outline" disabled />
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'forms' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Form Components</h2>
                <p className="showcase__section-description">
                  Componentes para construir formulários.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Input">
                  <div className="showcase__demo-group">
                    <Input
                      label="Nome"
                      placeholder="Digite seu nome"
                      helperText="Use seu nome completo"
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="seu@email.com"
                      error="Email inválido"
                    />
                  </div>
                </Card>

                <Card title="Textarea">
                  <Textarea
                    label="Mensagem"
                    placeholder="Digite sua mensagem..."
                    helperText="Máximo 500 caracteres"
                  />
                </Card>

                <Card title="Select">
                  <Select
                    label="Escolha uma opção"
                    value={selectValue}
                    onChange={setSelectValue}
                    options={[
                      { value: 'option1', label: 'Opção 1' },
                      { value: 'option2', label: 'Opção 2' },
                      { value: 'option3', label: 'Opção 3' },
                    ]}
                  />
                </Card>

                <Card title="Checkbox">
                  <div className="showcase__demo-group">
                    <Checkbox label="Concordo com os termos" id="terms" />
                    <Checkbox label="Desabilitado" id="disabled" disabled />
                  </div>
                </Card>

                <Card title="Radio Group">
                  <RadioGroup
                    name="example"
                    value={radioValue}
                    onChange={setRadioValue}
                    options={[
                      { value: 'option1', label: 'Opção 1' },
                      { value: 'option2', label: 'Opção 2' },
                      { value: 'option3', label: 'Opção 3' },
                    ]}
                  />
                </Card>

                <Card title="Toggle">
                  <div className="showcase__demo-group">
                    <Toggle
                      checked={toggleValue}
                      onChange={setToggleValue}
                      label="Habilitar notificações"
                    />
                  </div>
                </Card>

                <Card title="Switch">
                  <div className="showcase__demo-group">
                    <Switch
                      checked={switchValue}
                      onChange={setSwitchValue}
                      label="Modo escuro"
                    />
                  </div>
                </Card>

                <Card title="Slider">
                  <Slider
                    label="Volume"
                    min={0}
                    max={100}
                    value={sliderValue}
                    onChange={setSliderValue}
                  />
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'feedback' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Feedback Components</h2>
                <p className="showcase__section-description">
                  Componentes para fornecer feedback visual.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Alert">
                  <div className="showcase__demo-group">
                    <Alert title="Sucesso" variant="success" description="Operação realizada com sucesso!" />
                    <Alert title="Aviso" variant="warning" description="Verifique os dados antes de continuar." />
                    <Alert title="Erro" variant="danger" description="Ocorreu um erro ao processar." />
                  </div>
                </Card>

                <Card title="Progress">
                  <div className="showcase__demo-group">
                    <Progress value={30} showLabel />
                    <Progress value={60} variant="success" showLabel />
                    <Progress value={90} variant="warning" showLabel />
                  </div>
                </Card>

                <Card title="Skeleton">
                  <div className="showcase__demo-group">
                    <Skeleton width="100%" height={20} count={3} />
                  </div>
                </Card>

                <Card title="Spinner">
                  <div className="showcase__demo-group">
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                      <Spinner size="small" />
                      <Spinner size="medium" />
                      <Spinner size="large" />
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'layout' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Layout Components</h2>
                <p className="showcase__section-description">
                  Componentes para estruturar o layout.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Accordion">
                  <Accordion
                    items={[
                      { id: '1', title: 'Item 1', content: 'Conteúdo do item 1' },
                      { id: '2', title: 'Item 2', content: 'Conteúdo do item 2' },
                      { id: '3', title: 'Item 3', content: 'Conteúdo do item 3' },
                    ]}
                  />
                </Card>

                <Card title="Tabs">
                  <Tabs
                    tabs={[
                      { id: 'tab1', label: 'Tab 1', content: 'Conteúdo da aba 1' },
                      { id: 'tab2', label: 'Tab 2', content: 'Conteúdo da aba 2' },
                      { id: 'tab3', label: 'Tab 3', content: 'Conteúdo da aba 3' },
                    ]}
                  />
                </Card>

                <Card title="Collapsible">
                  <Collapsible title="Clique para expandir">
                    <Body>
                      Este é o conteúdo que fica oculto até você clicar no título.
                    </Body>
                  </Collapsible>
                </Card>

                <Card title="Separator">
                  <div className="showcase__demo-group">
                    <Body>Texto antes do separador</Body>
                    <Separator />
                    <Body>Texto depois do separador</Body>
                  </div>
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'navigation' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Navigation Components</h2>
                <p className="showcase__section-description">
                  Componentes para navegação.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Breadcrumb">
                  <Breadcrumb
                    items={[
                      { label: 'Home', href: '#' },
                      { label: 'Produtos', href: '#' },
                      { label: 'Eletrônicos', isActive: true },
                    ]}
                  />
                </Card>

                <Card title="Pagination">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={10}
                    onPageChange={setCurrentPage}
                  />
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'data' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Data Display</h2>
                <p className="showcase__section-description">
                  Componentes para exibir dados.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Table">
                  <Table columns={tableColumns} rows={tableData} striped />
                </Card>

                <Card title="Carousel">
                  <Carousel items={carouselItems} />
                </Card>

                <Card title="Avatar">
                  <div className="showcase__demo-group">
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <Avatar size="small" initials="JS" />
                      <Avatar size="medium" initials="MS" />
                      <Avatar size="large" initials="PC" />
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'overlays' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Overlay Components</h2>
                <p className="showcase__section-description">
                  Componentes que ficam sobrepostos.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Dialog">
                  <Button
                    label="Abrir Dialog"
                    onClick={() => setDialogOpen(true)}
                  />
                  <Dialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    title="Confirmar ação"
                  >
                    <Body>Deseja continuar com esta ação?</Body>
                    <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                      <Button
                        label="Confirmar"
                        variant="primary"
                        onClick={() => setDialogOpen(false)}
                      />
                      <Button
                        label="Cancelar"
                        variant="secondary"
                        onClick={() => setDialogOpen(false)}
                      />
                    </div>
                  </Dialog>
                </Card>

                <Card title="Tooltip">
                  <Tooltip content="Esta é uma dica" position="top">
                    <Button label="Passe o mouse" />
                  </Tooltip>
                </Card>
              </div>
            </section>
          )}

          {activeSection === 'typography' && (
            <section className="showcase__section">
              <div className="showcase__section-header">
                <h2 className="showcase__section-title">Typography</h2>
                <p className="showcase__section-description">
                  Componentes de texto e tipografia.
                </p>
              </div>

              <div className="showcase__grid">
                <Card title="Headings">
                  <div className="showcase__demo-group">
                    <Heading level={1}>Heading 1</Heading>
                    <Heading level={2}>Heading 2</Heading>
                    <Heading level={3}>Heading 3</Heading>
                    <Heading level={4}>Heading 4</Heading>
                    <Heading level={5}>Heading 5</Heading>
                    <Heading level={6}>Heading 6</Heading>
                  </div>
                </Card>

                <Card title="Text Styles">
                  <div className="showcase__demo-group">
                    <Body>Este é um texto de corpo.</Body>
                    <Separator />
                    <Label>Este é um label</Label>
                    <Separator />
                    <Kbd>Ctrl</Kbd>
                  </div>
                </Card>

                <Card title="Badge & Tag">
                  <div className="showcase__demo-group">
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <Badge label="Primary" variant="primary" />
                      <Badge label="Success" variant="success" />
                      <Badge label="Warning" variant="warning" />
                      <Badge label="Danger" variant="danger" />
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
