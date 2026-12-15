const template = (
  <div id="main" name={state.name} {...results} style={someStyle()}>
    <h1
      {...results()}
      disabled
      title={welcoming()}
    >
      <a href={"/"}>
        Welcome
      </a>
    </h1>
  </div>
);
