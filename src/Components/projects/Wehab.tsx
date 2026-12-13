import { Attachment, Facts, Figure, Flow, StepsFigure } from "../PostBlocks";

const img = (name: string) => `/assets/img/wehab/${name}`;

const Wehab = () => {
  return (
    <article className="post-sections">
      <Facts
        items={[
          ["Role", "CURIS research fellow"],
          ["Lab", <a href="https://wehab.stanford.edu/">Stanford Wehab Lab</a>],
          ["When", "Summer 2021"],
          ["Built", "PPG retainer, mic rig"],
        ]}
      />

      <p>
        I spent the summer after my freshman year working at the Stanford
        Psychophysiology Lab (<a href="https://wehab.stanford.edu/">Wehab Lab</a>)
        as part of the <a href="https://curis.stanford.edu/">CURIS</a>{" "}
        (undergraduate research in computer science) fellowship.
      </p>

      <p>
        My work involved using Arduino to construct and evaluate a palatal PPG
        and microphone apparatus for nasal cycle detection. I developed a
        pipeline that was capable of calculating loudness measurements and FFT
        frequency analyses using the collected nasal exhalation data.
      </p>

      <p>
        The initial mold was made from Trader Joe's pizza dough. I also ran
        wires out of my mouth in my freshman dorm and had to breathe out of a
        single nostril for hours on end.
      </p>

      <h2>Background</h2>
      <p>
        The nasal cycle refers to spontaneous congestion and decongestion of
        opposite sides of the nose. It is common in mammals and present in
        ~80% of the human population. It is periodic: shifts in the cycle are
        individual dependent but range from 0.5–2.5 hours on average.
      </p>
      <p>
        Congestion is controlled by tissue-covered flaps in the nose known as
        turbinates, and turbinate enlargement results in restricted nostril
        airflow.
      </p>

      <Figure
        size="medium"
        images={[
          {
            src: img("v2/nasal-cycle-chart.png"),
            alt: "Chart of airflow through each nostril alternating over eight hours",
          },
        ]}
        caption="The classical nasal cycle: airflow through each nostril alternates over several hours. Flanagan and Eccles, 1997."
      />

      <p>
        Studies show potential links between the nasal cycle and autonomic
        nervous system functioning, respiratory infection response, and
        mental/emotional disorders, motivating further research into nasal cycle
        detection methods.
      </p>

      <h2>Proposed Solution</h2>
      <p>
        Current methods are invasive, expensive, or constrained by the necessity
        to operate in a lab/clinical setting.
      </p>

      <Figure
        kind="photo"
        images={[
          { src: img("v2/endoscopy.png"), alt: "Four rigid nasal endoscopes", label: "Nasal endoscopy", weight: 326 },
          { src: img("v2/rhinomanometry.png"), alt: "A person breathing into a rhinomanometry mask connected to a computer", label: "Rhinomanometry and rhinoflowmetry", weight: 500 },
          { src: img("v2/pnef.png"), alt: "A peak nasal flow meter with a face mask", label: "Peak nasal expiratory flow", weight: 322 },
        ]}
        caption="How the nasal cycle is measured today. Images: Pownell et al. 1997; GM Instruments."
      />

      <Figure
        float="right"
        images={[
          {
            src: img("v2/sensor-placement.png"),
            alt: "Diagram of the roof of the mouth with the two sensor positions circled over the palatine arteries",
          },
        ]}
        caption="Sensor placement on the palatine arteries."
      />

      <p>
        We aim to create a self-contained retainer that uses
        photoplethysmography (PPG) sensors to analyze blood flow in the greater
        palatine arteries, which supply blood to the inferior turbinates. We
        also want to verify the existence of the nasal cycle with audio-based
        methods and determine alignment between our two approaches.
      </p>
      <p>
        Our goal is prototypes that are portable enough for long-term data
        collection, cost effective, and comfortable and non-invasive.
      </p>

      <h2>Methodology and Results</h2>

      <h3>Phase 1: Turbinate enlargement detection with PPG sensors</h3>
      <p>
        I placed two PPG sensors on the prototype base and tested them with
        dental wax and retainer designs. The sensors sit slightly in front of
        the first molar on either side, so their lateral positioning matches
        the branching of the greater palatine artery. They are fastened with
        waterproof tape for safety and connected to an Arduino-compatible
        microcontroller.
      </p>

      <Figure
        kind="photo"
        images={[
          { src: img("v2/wax-prototype.png"), alt: "Red dental wax mold with two PPG sensors", label: "Wax prototype" },
          { src: img("v2/retainer-prototype.png"), alt: "Clear retainer with two PPG sensors", label: "Retainer prototype" },
        ]}
      />

      <Figure
        images={[
          {
            src: img("v2/ppg-right.png"),
            alt: "PPG trace where the red (right) sensor has the larger amplitude",
            label: "Right (red) sensor stronger: left nostril dominant?",
          },
          {
            src: img("v2/ppg-left.png"),
            alt: "PPG trace where the blue (left) sensor has the larger amplitude",
            label: "Left (blue) sensor stronger: right nostril dominant?",
          },
        ]}
        caption="PPG readings from two trials. We read the sensor with the larger amplitude as a sign of which nostril was dominant."
      />

      <h3>Phase 2: Nostril dominance detection with a microphone</h3>

      <Figure
        kind="photo"
        float="right"
        images={[
          { src: img("v2/mic-side.png"), alt: "Side view of the chin strap with a lapel microphone under the nose" },
          { src: img("v2/mic-front.png"), alt: "Front view of the chin strap and microphone" },
        ]}
        caption="The microphone rig, worn on a sleep apnea chin strap."
      />

      <p>
        I attached an omnidirectional lapel microphone to a sleep apnea chin
        strap, which kept a consistent angle towards and distance from each
        nostril. Covering one nostril with a finger, I performed five
        inhalation-exhalation sets timed at three seconds each, recorded them,
        and calculated the integrated loudness of each resulting audio file.
      </p>

      <Flow
        steps={[
          { name: "Audio file" },
          { name: "K-filtering" },
          { name: "Thresholding" },
          { name: "Summation" },
          { name: "Loudness", note: "LUFS" },
        ]}
        caption="From a recording to a single loudness value."
      />

      <StepsFigure
        columns={["Right nostril", "Left nostril"]}
        rows={[
          {
            label: "Original data",
            images: [
              { src: img("v2/mic-right-original.png"), alt: "Right nostril recording, original" },
              { src: img("v2/mic-left-original.png"), alt: "Left nostril recording, original" },
            ],
          },
          {
            label: "High-pass filtering",
            images: [
              { src: img("v2/mic-right-highpass.png"), alt: "Right nostril recording after high-pass filtering" },
              { src: img("v2/mic-left-highpass.png"), alt: "Left nostril recording after high-pass filtering" },
            ],
          },
          {
            label: "Inhalation removal",
            images: [
              { src: img("v2/mic-right-noinhale.png"), alt: "Right nostril recording with inhalations removed" },
              { src: img("v2/mic-left-noinhale.png"), alt: "Left nostril recording with inhalations removed" },
            ],
          },
        ]}
        caption="The five breaths through each nostril, cleaned up step by step before measuring loudness."
      />

      <h2>Discussion</h2>
      <p>
        We conducted experimentation by blocking a nostril or lying sideways,
        thus forcing one nostril to dominate breathing over the other. Trials
        from both PPG-based prototypes were inconclusive. There was no
        replicable or statistically significant relationship between PPG
        readings and nostril airflow, and lying on one side to force blood flow
        did not result in a shift between the amplitudes in the readings.
        Readings were heavily impacted by sensor placement and pressure against
        the artery. Turbinate enlargement is also one of many factors
        contributing to the nasal cycle, and the greater palatine artery is only
        connected to one of three nasal turbinates.
      </p>
      <p>
        Preliminary testing and analysis with the microphone readings were more
        promising. The testing apparatus resulted in replicable measurements
        across trials, and there was alignment between computed loudness
        measurements and peak nasal expiratory flow measurements (our gold
        standard).
      </p>

      <h2>Future Work</h2>
      <p>
        The retainer showed a higher amplitude from the right sensor in every
        trial, due to sensor placement (aligning a flat sensor to the curved
        palate) or sensor error. We developed a flexible PPG sensor for the
        retainer to test next.
      </p>
      <p>
        Loudness is difficult to interpret as a standalone metric, so the next
        steps were:
      </p>
      <ul>
        <li>Compare the energy in each audio signal</li>
        <li>
          Use a baseline frequency (e.g. a 1 kHz tone) so LUFS and dB values
          can be compared on a relative scale
        </li>
        <li>Record ambient noise in the room and filter it out</li>
        <li>
          Compare results with a rhinomanometer, the academic convention for
          nasal cycle detection
        </li>
        <li>
          Use temperature and pressure sensors to check for cyclic changes in
          the nose
        </li>
      </ul>

      <Attachment
        href={img("curis_poster.png")}
        thumb={img("curis_poster.png")}
        title="Research poster presented at the CURIS symposium"
        meta="Open full poster ↗"
      />
    </article>
  );
};

export default Wehab;
