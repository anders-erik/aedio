
console.log("main.js loaded");

class ToneGenerator
{
    audoContext;
    oscillators = [];

    el = {
        frequencyInput: document.getElementById("frequency"),
        frequencyValueLabel: document.getElementById("frequency-value-label"),
        playButton: document.getElementById("play")
    };

    constructor()
    {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

        this.el.frequencyValueLabel.textContent = this.el.frequencyInput.value; // Display initial value
        this.el.frequencyInput.addEventListener("input", () =>
        {
            this.el.frequencyValueLabel.textContent = this.el.frequencyInput.value;
            this.playTone(Number(this.el.frequencyInput.value));
        }); 

        this.el.playButton.addEventListener("click", async () =>
        {
            if (this.audioContext.state === "suspended")
            {
                await this.audioContext.resume();
            }

            this.playTone(Number(this.el.frequencyInput.value));
        });
    }

    playTone(frequency)
    {
        console.log(`new_oscillator.state: ${this.oscillators[0]?.state}`);

        // Stop and remove old oscillators
        for (const oscillator of this.oscillators)
        {
            oscillator.stop();
        }
        this.oscillators = [];


        this.oscillators.push(this.audioContext.createOscillator());
        const new_oscillator = this.oscillators[0];
        new_oscillator.type = "sine";
        new_oscillator.frequency.value = frequency;

        // GAIN NODE
        const gainNode = this.audioContext.createGain();
        gainNode.gain.value = 0.05;
        gainNode.connect(this.audioContext.destination);
        // gainNode.disconnect(this.audioContext.destination);

        // START AND STOP
        new_oscillator.connect(gainNode);
        new_oscillator.start();
        new_oscillator.stop(this.audioContext.currentTime + 1);
    }
}

const toneGenerator = new ToneGenerator();


// // let audioContext;
// let ctx = new (window.AudioContext || window.webkitAudioContext)();

// let oscillators = [];

// // function getAudioContext()
// // {
// //   if (!audioContext)
// //   {
// //     audioContext = new (window.AudioContext || window.webkitAudioContext)();
// //   }
// //   return audioContext;
// // }

// const el = {
//     frequencyInput: document.getElementById("frequency"),
//     frequencyValueLabel: document.getElementById("frequency-value-label"),
//     playButton: document.getElementById("play")
// };





// function playTone(frequency)
// {
//     // const ctx = getAudioContext();
//     const oscillator = ctx.createOscillator();
//     const gainNode = ctx.createGain();

//     oscillator.type = "sine";
//     oscillator.frequency.value = frequency;

//     // Keep output gentle to avoid clipping on some devices.
//     gainNode.gain.value = 0.2;

//     oscillator.connect(gainNode);
//     gainNode.connect(ctx.destination);

//     oscillator.start();
//     oscillator.stop(ctx.currentTime + 1);
// }

// document.getElementById("play").addEventListener("click", async () =>
// {
//     const frequency = Number(el.frequencyInput.value);

//     // const ctx = getAudioContext();
//     if (ctx.state === "suspended")
//     {
//     await ctx.resume();
//     }

//     playTone(frequency);
// });

