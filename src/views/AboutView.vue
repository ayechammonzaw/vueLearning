<template>
  <div>
    <div class="">
      <h5> This is about Page</h5>

      <h6>{{ this.$route.params.name}}</h6>
      <h6>{{ this.$route.params.age}}</h6>
      <button class="btn btn-warning me-2" @click="goHome()">Home</button>
      <button class="btn btn-warning me-2" @click="goList()">List</button>
    </div>
  </div>
</template>

<script>
  export default {
    methods: {
      goHome() {
        this.$router.push('/');
      },
      goList(){
        this.$router.push({name:'allList'})
      }
    },
  }
</script>

<style lang="stylus" scoped>

</style>