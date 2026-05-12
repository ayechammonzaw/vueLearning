  <template>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link> |
      <router-link to="/allList">All List</router-link> |
      <router-link to="/todoallList">To do All List</router-link>|
      <router-link to="/homePage">Home</router-link>|
      <router-link to="/loginPage">Login</router-link>
    </nav>
    <div class=" ">
      <router-view/>
    </div>
  </template>

  <style lang="scss">
  #app {
    font-family: Avenir, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: black;
  }

  nav {
    padding: 30px;

    a {
      font-weight: bold;
      color: #2c3e50;

      &.router-link-exact-active {
        color: #42b983;
      }
    }
  }
  </style>
