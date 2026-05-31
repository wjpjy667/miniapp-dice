Page({
  data: {
    num: 1,
    rolling: false,
    rotate: 0,
    history: [],
    dots: { 1: true, 2: false, 3: true, 4: false, 5: true, 6: false }
  },

  rollDice() {
    if (this.data.rolling) return

    this.setData({ rolling: true })

    let count = 0
    const total = 10
    const timer = setInterval(() => {
      const n = Math.floor(Math.random() * 6) + 1
      const r = Math.floor(Math.random() * 360)
      this.setData({ num: n, rotate: r })
      count++
      if (count >= total) {
        clearInterval(timer)
        const final = Math.floor(Math.random() * 6) + 1
        this.setData({
          num: final,
          rolling: false,
          history: [final, ...this.data.history].slice(0, 20)
        })
      }
    }, 80)
  }
})
