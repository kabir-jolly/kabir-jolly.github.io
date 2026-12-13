import { Figure, Table } from "../PostBlocks";

const img = (name: string) => `/assets/img/231n/${name}`;

const DepthAwarePixel2Mesh = () => {
  return (
    <article className="post-sections">
      <p>
        <a
          href="http://cs231n.stanford.edu/"
        >
          CS 231N (Deep Learning for Computer Vision)
        </a>{" "}
        has probably been my favorite class at Stanford so far. It was
        incredibly well taught and also dove deeper into many of the topics I
        found to be especially interesting when doing my own ML/DL research
        throughout the years. Even as early as high school, I remember watching{" "}
        <a
          href="https://www.youtube.com/watch?v=NfnWJUyUJYU&list=PLkt2uSq6rBVctENoVBg1TpCC7OQi31AlC&pp=iAQB"
        >
          Andrej Karpathy's CS 231N
        </a>{" "}
        lectures on YouTube, and it was actually one of the reasons that got me
        excited to apply for Stanford in the first place.
      </p>

      <p>
        The course consists of a wide variety of topics, but I wanted to more
        specifically share my final project, which I had the pleasure of working
        on with Julian Quevedo and Rohin Manvi. If you would like to read the
        original paper, you can find it{" "}
        <a
          href="/assets/pdf/231N_Final_Paper.pdf"
        >
          here
        </a>
        .
      </p>

      {/* Background */}
      <h2>Background</h2>
      <p>
        Computer vision has become increasingly accurate at detecting objects
        in 2D inputs, from models like Mask R-CNN to instance and semantic
        segmentation.
      </p>

      <Figure
        images={[
          {
            src: img("v2/mesh-rcnn.png"),
            alt: "Overview diagram of Mesh R-CNN: a voxel branch cubifies a chair image into a coarse mesh, which a three-stage mesh refinement branch turns into the final mesh",
          },
        ]}
        caption="Overview of Mesh R-CNN. Figure from Gkioxari, Malik, and Johnson."
      />

      <p>
        Mesh R-CNN is one major advancement in this space. From a single 2D RGB
        image, it builds a voxel representation of the object, then uses a
        GNN-based approach to translate those voxels into a topologically
        accurate 3D mesh.
      </p>

      {/* Proposed Solution */}
      <h2>Proposed Solution</h2>
      <p>
        Current systems lack a major component of object recognition that we as
        humans use to perceive the world around us: <i>depth</i>. So we fed it
        to them. We used MiDaS to predict a depth map for every image, stacked
        it on as a fourth channel, and adapted the models to take RGB-D input.
        The short version: adding depth gave Pixel2Mesh a clear improvement, but
        seemed to make little difference for Mesh R-CNN.
      </p>

      <Figure
        images={[
          { src: img("v2/methods-choy.png"), alt: "Airplane reconstructed as a voxel volume", label: "Volume as output (Choy et al.)" },
          { src: img("v2/methods-fan.png"), alt: "Airplane reconstructed as a point cloud", label: "Point cloud as output (Fan et al.)" },
          { src: img("v2/methods-wang.png"), alt: "Airplane reconstructed as a smooth mesh by Pixel2Mesh", label: "Pixel2Mesh (Wang et al.)" },
        ]}
        caption="Three existing ways to reconstruct a 3D object from one image."
      />

      <Figure
        images={[{ src: img("v2/midas.png"), alt: "MiDaS depth maps predicted from single-view photos" }]}
        caption="MiDaS depth predictions on single-view photos. Figure from Ranftl et al."
      />

      {/* Methodology and Results */}
      <h2>Methodology and Results</h2>

      <h3>
        RGB-D Backbone and Mesh Refinement Head
      </h3>
      <p>
        To allow Mesh R-CNN to take RGB-D images as input, we changed the first
        ResNet layer to learn four-channel filters instead of three-channel
        filters. We take advantage of pretraining by copying over the weights
        for the first three channels and only train the fourth from scratch.
      </p>

      <Table
        head={["Index", "Inputs", "Operation", "Output shape"]}
        rows={[
          ["(1)", "Input", "Image", "137 × 137 × 3"],
          ["(2)", "(1)", <>ResNet-50 <code>conv2_3</code></>, "35 × 35 × 256"],
          ["(3)", "(2)", <>ResNet-50 <code>conv3_4</code></>, "18 × 18 × 512"],
          ["(4)", "(3)", <>ResNet-50 <code>conv4_6</code></>, "9 × 9 × 1024"],
          ["(5)", "(4)", <>ResNet-50 <code>conv5_3</code></>, "5 × 5 × 2048"],
          ["(6)", "(5)", "Bilinear interpolation", "24 × 24 × 2048"],
          ["(7)", "(6)", "Voxel branch", "48 × 48 × 48"],
          ["(8)", "(7)", <code>cubify</code>, "|V| × 3, |F| × 3"],
          ["(9)", "(2), (3), (4), (5), (8)", "Refinement stage 1", "|V| × 3, |F| × 3"],
          ["(10)", "(2), (3), (4), (5), (9)", "Refinement stage 2", "|V| × 3, |F| × 3"],
          ["(11)", "(2), (3), (4), (5), (10)", "Refinement stage 3", "|V| × 3, |F| × 3"],
        ]}
        caption="The RGB-D Mesh R-CNN architecture."
      />

      <p>
        Chamfer distance and the normal distance are used as losses for the
        mesh. Pointclouds P and Q are sampled from the ground truth and the
        intermediate mesh predictions from the model.
      </p>

      <Figure
        size="medium"
        images={[{ src: img("v2/loss-chamfer.png"), alt: "Chamfer distance loss between point clouds P and Q" }]}
        caption="Chamfer distance."
      />
      <Figure
        size="medium"
        images={[{ src: img("v2/loss-normal.png"), alt: "Normal distance loss between point clouds P and Q" }]}
        caption="Normal distance between point clouds."
      />

      <h3>
        Differentiable Rendering (Unfinished)
      </h3>
      <p>
        We also tried to supervise the generated meshes more directly by
        augmenting the loss with differentiable rendering: use a differentiable
        rasterizer to render a depth map of the generated mesh, then measure the
        error between that rendered depth map and the "ground-truth" depth
        channel. This would let the model take further advantage of the RGB-D
        images, producing meshes with the same depth characteristics as the
        input depth map. For the comparison to mean anything, the loss must be
        scale-invariant, and the rendered depth maps must come from the same
        camera positions as the input images.
      </p>

      <p>
        We hit three snags and were unable to fully implement the
        scale-invariant depth loss: MiDaS hallucinates a ground plane beneath the
        ShapeNet renderings, MiDaS outputs an <i>inverse</i> depth map, and the
        differentiable renderer simply marks all background points as −1. We
        hope to investigate solving these problems together in future work.
      </p>

      <Figure
        size="medium"
        kind="photo"
        images={[
          { src: img("v2/depth-estimation.png"), alt: "MiDaS depth estimation of an airplane", label: "Depth estimation" },
          { src: img("v2/mesh-reconstruction.png"), alt: "The resulting noisy mesh reconstruction", label: "Mesh reconstruction" },
        ]}
      />

      {/* Dataset and Features */}
      <h2>Dataset and Features</h2>
      <p>
        We trained our model on two datasets: ShapeNet Core (along with
        renderings from R2N2) and Pix3D. ShapeNet Core consists of over 50,000
        3D meshes, which R2N2 provides rendered images of.
      </p>

      <Figure
        size="small"
        images={[{ src: img("v2/shapenet.png"), alt: "Grid of ShapeNet renderings: chairs, laptops, benches and airplanes" }]}
        caption="ShapeNet renderings."
      />

      <p>
        We use MiDaS to predict each image's depth map which we stack to produce
        four-channel RGB-D images.
      </p>

      {/* Results and Future Work */}
      <h2>Results and Future Work</h2>
      <p>
        Adding depth resulted in a clear improvement for Pixel2Mesh, but seemed
        to make little difference for Mesh R-CNN.
      </p>

      <Table
        head={["Model", "Chamfer distance (RGB)", "Chamfer distance (RGB-D)"]}
        align={["l", "r", "r"]}
        fit
        rows={[
          ["Pixel2Mesh", "4.915", <b>3.707</b>],
          ["Mesh R-CNN", <b>4.729</b>, "4.791"],
        ]}
        caption="Lower is better."
      />

      <p>
        A possible extension is to construct colored meshes that accurately
        represent the textures and materials that appear in images. Since we
        represent meshes as graphs, our idea is to incorporate color as an
        additional node feature: instead of predicting 3-dimensional features
        in the mesh refinement stage, Mesh R-CNN would predict 6-dimensional
        ones, the first three for the vertex coordinate and the second three
        for RGB values. As supervision, the meshes in the datasets would need
        vertex colorings.
      </p>

      <p>
        We also plan to continue the unfinished work on using differentiable
        rendering and the depth images during training. We hope to overcome the
        aforementioned roadblocks and hypothesize that due to the additional
        information fed in during training time, it is likely to outperform the
        results exhibited by the current depth-aware Pixel2Mesh.
      </p>
    </article>
  );
};

export default DepthAwarePixel2Mesh;
