/* Data for the interactive MaxSim demo (static/js/maxsim.js).
   Every number is a cosine similarity computed with the checkpoint 02_short_long_random_sampling_ctx248_unfrozen_lr2e-5_mask0.1_stratified_lumi_cls_sentence_bag_K12_S1to3_ft1_bi_reg2only_filip_merged_fatt2_clscand_noclssub_10M
   (final B/16 model, 8 frames, 'middle' sampling, eval mode, no patch masking): the first 8 entries are the frame tokens f1..f8 (after inter-frame
   attention, projected), the last 2 are the register tokens r1, r2. The routing drawn by the page is the argmax of these 10 numbers.
   Subcaptions are sentences / merges of the video's training sentence bag, picked by hand; negatives are sentences of other training videos. */
window.MAXSIM_DATA = {
 "numFrames": 8,
 "numRegisters": 2,
 "videos": [
  {
   "id": "Qxd_ixQJ0GM_00:07:35.040_00:08:40.960",
   "ytId": "Qxd_ixQJ0GM",
   "title": "Spaceship builds a spiral track",
   "thumb": "static/images/maxsim/Qxd_ixQJ0GM/thumb.jpg",
   "frames": [
    "static/images/maxsim/Qxd_ixQJ0GM/frame_0.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_1.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_2.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_3.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_4.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_5.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_6.jpg",
    "static/images/maxsim/Qxd_ixQJ0GM/frame_7.jpg"
   ],
   "subcaptions": [
    {
     "text": "The spaceship continues moving and remains visible as a yellow base appears on the ground. A red spaceship with a dome-shaped cockpit flies over a yellow platform.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4556,
      0.4555,
      0.4685,
      0.4333,
      0.4304,
      0.4331,
      0.4175,
      0.4155,
      0.4111,
      0.4505
     ]
    },
    {
     "text": "A red spaceship with a dome-shaped cockpit flies over a yellow platform. A green component is added to the structure, followed by the construction of a blue spiral track on top. A purple and transparent structure with red components forms and spins.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4519,
      0.4527,
      0.4666,
      0.4659,
      0.4662,
      0.4694,
      0.4676,
      0.4614,
      0.4171,
      0.4805
     ]
    },
    {
     "text": "A green component is added to the structure, followed by the construction of a blue spiral track on top. A green funnel emerges, leading to a blue spiral.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4082,
      0.409,
      0.4278,
      0.4498,
      0.4397,
      0.4438,
      0.4823,
      0.47,
      0.3902,
      0.4583
     ]
    },
    {
     "text": "A green background with scattered colorful sticks is shown.",
     "kind": "multi",
     "source": "Tarsier2 sentence 1",
     "sims": [
      0.41,
      0.4108,
      0.3965,
      0.4068,
      0.4332,
      0.4401,
      0.4022,
      0.4068,
      0.4614,
      0.4047
     ]
    },
    {
     "text": "A purple and transparent structure with red components forms and spins. The structure continues to build, adding more red and transparent elements.",
     "kind": "single",
     "source": "2 sentences merged (Tarsier2)",
     "sims": [
      0.4338,
      0.4452,
      0.4281,
      0.4377,
      0.4745,
      0.4863,
      0.4347,
      0.44,
      0.394,
      0.457
     ]
    },
    {
     "text": "The structure continues to build, adding more red and transparent elements. A purple curved structure appears, with a red circular wheel attached to it. A purple and transparent structure with red components forms and spins.",
     "kind": "single",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4432,
      0.4535,
      0.4405,
      0.4609,
      0.4823,
      0.4911,
      0.4565,
      0.4568,
      0.4006,
      0.474
     ]
    },
    {
     "text": "A red spaceship with a dome and face appears and moves to the right. A green component is added to the structure, followed by the construction of a blue spiral track on top.",
     "kind": "multi",
     "source": "2 sentences merged (Tarsier2)",
     "sims": [
      0.4468,
      0.4452,
      0.4515,
      0.4415,
      0.4446,
      0.4487,
      0.4617,
      0.4556,
      0.4041,
      0.4673
     ]
    },
    {
     "text": "A red block descends the spiral and enters a yellow container.",
     "kind": "single",
     "source": "Qwen3-VL sentence 5",
     "sims": [
      0.4205,
      0.4266,
      0.4584,
      0.4757,
      0.4812,
      0.4865,
      0.4843,
      0.4906,
      0.4126,
      0.4748
     ]
    },
    {
     "text": "A yellow pole extends from the base, and a blue platform rises first, followed by a purple platform. A yellow vertical structure with red segments rises from the platform, followed by stacked blue and purple circular discs.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4349,
      0.4362,
      0.4596,
      0.5048,
      0.4815,
      0.4787,
      0.4655,
      0.4697,
      0.4337,
      0.4833
     ]
    },
    {
     "text": "A red spaceship with a dome and face appears and moves to the right. A yellow vertical structure with red segments rises from the platform, followed by stacked blue and purple circular discs. A purple and transparent structure with red components forms and spins.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4667,
      0.4699,
      0.4717,
      0.4798,
      0.4768,
      0.4816,
      0.4617,
      0.4623,
      0.4376,
      0.4885
     ]
    },
    {
     "text": "A red spaceship with a dome-shaped cockpit flies over a yellow platform.",
     "kind": "single",
     "source": "Qwen3-VL sentence 1",
     "sims": [
      0.4465,
      0.4436,
      0.4592,
      0.4201,
      0.4129,
      0.4164,
      0.3999,
      0.3964,
      0.3973,
      0.442
     ]
    },
    {
     "text": "A green funnel emerges, leading to a blue spiral. A red spaceship with a dome-shaped cockpit flies over a yellow platform. A purple curved structure appears, with a red circular wheel attached to it.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL)",
     "sims": [
      0.4578,
      0.4631,
      0.4727,
      0.4744,
      0.4674,
      0.4693,
      0.4701,
      0.4623,
      0.4287,
      0.4811
     ]
    },
    {
     "text": "A pair of hands positions two potatoes directly under the faucet’s water stream, adjusting their orientation to ensure water flows over all surfaces.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "GjHVzqjsnWU",
     "sims": [
      0.3109,
      0.3,
      0.3071,
      0.3091,
      0.2953,
      0.2935,
      0.3119,
      0.3122,
      0.2953,
      0.331
     ]
    },
    {
     "text": "The lighting is bright from the right side, creating a soft glow on the person and the baby.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "qku64GTBxsI",
     "sims": [
      0.2605,
      0.2514,
      0.2431,
      0.2357,
      0.2292,
      0.2305,
      0.2366,
      0.2651,
      0.2396,
      0.2786
     ]
    }
   ]
  },
  {
   "id": "m-jZD-bVUM8_00:01:36.133_00:02:10.133",
   "ytId": "m-jZD-bVUM8",
   "title": "Hilltop, temple and garden walk",
   "thumb": "static/images/maxsim/m-jZD-bVUM8/thumb.jpg",
   "frames": [
    "static/images/maxsim/m-jZD-bVUM8/frame_0.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_1.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_2.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_3.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_4.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_5.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_6.jpg",
    "static/images/maxsim/m-jZD-bVUM8/frame_7.jpg"
   ],
   "subcaptions": [
    {
     "text": "It transitions to a woman with a straw hat and white shirt standing on a hill overlooking a city with white buildings and a mountain in the distance; the sky is cloudy. Next, two women walk along a garden path surrounded by flowers; both wear face masks and backpacks, one in a red sleeveless top and black shorts, the other in a gray shirt and jeans.",
     "kind": "multi",
     "source": "2 sentences merged (Qwen3-VL)",
     "sims": [
      0.4607,
      0.4591,
      0.4523,
      0.446,
      0.4465,
      0.4667,
      0.4627,
      0.4515,
      0.4718,
      0.4828
     ]
    },
    {
     "text": "The scene then shifts to a man taking a photograph of a woman in front of a tall, multi-tiered temple structure; the woman wears a light-colored hat and white shirt, the man wears a blue shirt, and the sky is blue with white clouds.",
     "kind": "single",
     "source": "Qwen3-VL sentence 3",
     "sims": [
      0.443,
      0.4413,
      0.4821,
      0.4782,
      0.4666,
      0.418,
      0.4206,
      0.4095,
      0.4777,
      0.4711
     ]
    },
    {
     "text": "The scene transitions to a garden where two women, one wearing a red mask and the other a gray mask, walk along a path surrounded by colorful flowers. Next, two women walk along a garden path surrounded by flowers; both wear face masks and backpacks, one in a red sleeveless top and black shorts, the other in a gray shirt and jeans.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4129,
      0.4179,
      0.4186,
      0.4199,
      0.4225,
      0.4932,
      0.4861,
      0.4689,
      0.4392,
      0.462
     ]
    },
    {
     "text": "The scene then shifts to a woman standing on a hill, holding her hat with both hands and looking out over a town with white buildings and a cloudy sky. A man takes a photo of the woman, and they both look at the camera screen together. The scene transitions to a garden where two women, one wearing a red mask and the other a gray mask, walk along a path surrounded by colorful flowers.",
     "kind": "multi",
     "source": "3 sentences merged (Tarsier2)",
     "sims": [
      0.4679,
      0.4651,
      0.4637,
      0.4592,
      0.4611,
      0.4642,
      0.4675,
      0.4521,
      0.4775,
      0.486
     ]
    },
    {
     "text": "A man takes a photo of the woman, and they both look at the camera screen together.",
     "kind": "single",
     "source": "Tarsier2 sentence 3",
     "sims": [
      0.4235,
      0.4201,
      0.4788,
      0.4804,
      0.4864,
      0.4422,
      0.4545,
      0.4379,
      0.4268,
      0.4452
     ]
    },
    {
     "text": "The woman with long brown hair adjusts the large straw hat on her head while standing with her back to the camera, overlooking a town with white and beige buildings, a mountain, and a castle-like structure. It transitions to a woman with a straw hat and white shirt standing on a hill overlooking a city with white buildings and a mountain in the distance; the sky is cloudy. The scene then shifts to a woman standing on a hill, holding her hat with both hands and looking out over a town with white buildings and a cloudy sky.",
     "kind": "single",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2 + pos1)",
     "sims": [
      0.4822,
      0.4762,
      0.4389,
      0.4302,
      0.4273,
      0.3939,
      0.3972,
      0.3922,
      0.457,
      0.4571
     ]
    },
    {
     "text": "The scene then shifts to a woman standing on a hill, holding her hat with both hands and looking out over a town with white buildings and a cloudy sky. It transitions to a woman with a straw hat and white shirt standing on a hill overlooking a city with white buildings and a mountain in the distance; the sky is cloudy.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4798,
      0.4731,
      0.4434,
      0.4354,
      0.4329,
      0.3981,
      0.4021,
      0.3944,
      0.4586,
      0.4585
     ]
    },
    {
     "text": "The scene transitions to a garden where two women, one wearing a red mask and the other a gray mask, walk along a path surrounded by colorful flowers. The woman with long brown hair adjusts the large straw hat on her head while standing with her back to the camera, overlooking a town with white and beige buildings, a mountain, and a castle-like structure.",
     "kind": "multi",
     "source": "2 sentences merged (Tarsier2 + pos1)",
     "sims": [
      0.4606,
      0.4627,
      0.4408,
      0.4347,
      0.4355,
      0.4527,
      0.4523,
      0.4385,
      0.4675,
      0.4749
     ]
    },
    {
     "text": "The woman on the left points at the flowers while walking.",
     "kind": "single",
     "source": "Qwen3-VL sentence 5",
     "sims": [
      0.3954,
      0.3931,
      0.407,
      0.4095,
      0.4104,
      0.4699,
      0.487,
      0.4772,
      0.4289,
      0.449
     ]
    },
    {
     "text": "The scene then shifts to a man taking a photograph of a woman in front of a tall, multi-tiered temple structure; the woman wears a light-colored hat and white shirt, the man wears a blue shirt, and the sky is blue with white clouds. Next, two women walk along a garden path surrounded by flowers; both wear face masks and backpacks, one in a red sleeveless top and black shorts, the other in a gray shirt and jeans.",
     "kind": "multi",
     "source": "2 sentences merged (Qwen3-VL)",
     "sims": [
      0.4398,
      0.4424,
      0.4692,
      0.4672,
      0.4623,
      0.4756,
      0.4713,
      0.4574,
      0.4772,
      0.4883
     ]
    },
    {
     "text": "Next, two women walk along a garden path surrounded by flowers; both wear face masks and backpacks, one in a red sleeveless top and black shorts, the other in a gray shirt and jeans.",
     "kind": "single",
     "source": "Qwen3-VL sentence 4",
     "sims": [
      0.4134,
      0.4181,
      0.4208,
      0.4219,
      0.4253,
      0.4934,
      0.4855,
      0.4711,
      0.4423,
      0.4657
     ]
    },
    {
     "text": "The woman on the left points at the flowers while walking. The scene then shifts to a woman standing on a hill, holding her hat with both hands and looking out over a town with white buildings and a cloudy sky. A man takes a photo of the woman, and they both look at the camera screen together.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.47,
      0.4654,
      0.4674,
      0.4627,
      0.4641,
      0.4622,
      0.4735,
      0.4643,
      0.4821,
      0.4914
     ]
    },
    {
     "text": "The level includes obstacles such as red blocks, a pink circular device with a red arrow, pipes, and a Koopa (a green shell with a white body).",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "bdfFo0Sz_o4",
     "sims": [
      0.2895,
      0.2877,
      0.2811,
      0.2851,
      0.2858,
      0.2774,
      0.2841,
      0.2788,
      0.2856,
      0.2981
     ]
    },
    {
     "text": "The scene then zooms out to reveal a third character on the left, with all three characters visible against the same colorful background.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "D4lEI4dZNTQ",
     "sims": [
      0.3117,
      0.3114,
      0.3066,
      0.3025,
      0.3052,
      0.3043,
      0.3086,
      0.3084,
      0.3127,
      0.3179
     ]
    }
   ]
  },
  {
   "id": "rgwoRj4fhRs_00:06:35.333_00:07:32.667",
   "ytId": "rgwoRj4fhRs",
   "title": "Hydrofoil vehicle on land and river",
   "thumb": "static/images/maxsim/rgwoRj4fhRs/thumb.jpg",
   "frames": [
    "static/images/maxsim/rgwoRj4fhRs/frame_0.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_1.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_2.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_3.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_4.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_5.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_6.jpg",
    "static/images/maxsim/rgwoRj4fhRs/frame_7.jpg"
   ],
   "subcaptions": [
    {
     "text": "The vehicle is then depicted on a river, moving at high speed and creating waves.",
     "kind": "single",
     "source": "Tarsier2 sentence 4",
     "sims": [
      0.4168,
      0.4682,
      0.4511,
      0.4353,
      0.431,
      0.4736,
      0.4668,
      0.4673,
      0.4626,
      0.468
     ]
    },
    {
     "text": "The video concludes with the hydrofoil vehicle in motion on the water. The camera focuses on the vehicle's engine, showcasing detailed components like pipes and wiring. The vehicle is displayed from multiple angles on land.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4476,
      0.4468,
      0.4684,
      0.4632,
      0.4645,
      0.4485,
      0.4696,
      0.4499,
      0.4548,
      0.4851
     ]
    },
    {
     "text": "The camera focuses on the vehicle's engine, showcasing detailed components like pipes and wiring. Close-up views of the engine and mechanical systems are presented.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4457,
      0.3883,
      0.4285,
      0.4621,
      0.4869,
      0.4003,
      0.4269,
      0.3975,
      0.4339,
      0.4687
     ]
    },
    {
     "text": "A close-up of the vehicle's interior reveals a steering wheel, numerous gauges, and control panels. Close-up views of the engine and mechanical systems are presented. The camera focuses on the vehicle's engine, showcasing detailed components like pipes and wiring.",
     "kind": "single",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4446,
      0.3881,
      0.4278,
      0.4582,
      0.4824,
      0.4001,
      0.4277,
      0.3983,
      0.428,
      0.4585
     ]
    },
    {
     "text": "The vehicle's exterior is shown from a ground-level perspective, highlighting its yellow body and design. The vehicle is then depicted on a river, moving at high speed and creating waves. A man in a gray polo shirt places his right hand on a metallic propulsion assembly connected to the hydrofoil boat’s propeller, with the yellow vehicle’s engine housing visible behind him.",
     "kind": "multi",
     "source": "3 sentences merged (Tarsier2 + pos1)",
     "sims": [
      0.4736,
      0.4731,
      0.4811,
      0.4736,
      0.4556,
      0.476,
      0.4847,
      0.4734,
      0.4842,
      0.4996
     ]
    },
    {
     "text": "The vehicle is displayed from multiple angles on land.",
     "kind": "single",
     "source": "Qwen3-VL sentence 3",
     "sims": [
      0.4268,
      0.4352,
      0.4771,
      0.4508,
      0.4319,
      0.439,
      0.4743,
      0.4375,
      0.4521,
      0.4572
     ]
    },
    {
     "text": "The vehicle's exterior is shown from a ground-level perspective, highlighting its yellow body and design. The video concludes with the hydrofoil vehicle in motion on the water. Close-up views of the engine and mechanical systems are presented.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4653,
      0.4587,
      0.4783,
      0.479,
      0.4668,
      0.4605,
      0.4816,
      0.4614,
      0.4705,
      0.4964
     ]
    },
    {
     "text": "The vehicle is then depicted on a river, moving at high speed and creating waves. The vehicle continues to navigate the river, producing a wake.",
     "kind": "single",
     "source": "2 sentences merged (Tarsier2)",
     "sims": [
      0.3947,
      0.4681,
      0.4419,
      0.4215,
      0.405,
      0.4748,
      0.4547,
      0.47,
      0.4525,
      0.4615
     ]
    },
    {
     "text": "The video concludes with the hydrofoil vehicle in motion on the water. The vehicle is displayed from multiple angles on land. A man in a gray polo shirt places his right hand on a metallic propulsion assembly connected to the hydrofoil boat’s propeller, with the yellow vehicle’s engine housing visible behind him.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2 + pos1)",
     "sims": [
      0.4718,
      0.4606,
      0.4761,
      0.4622,
      0.448,
      0.4596,
      0.4772,
      0.4594,
      0.4732,
      0.4906
     ]
    },
    {
     "text": "The vehicle's exterior is shown from a ground-level perspective, highlighting its yellow body and design. The vehicle is displayed from multiple angles on land.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4333,
      0.4188,
      0.4709,
      0.4586,
      0.4139,
      0.4253,
      0.464,
      0.4281,
      0.4456,
      0.4585
     ]
    },
    {
     "text": "The vehicle continues to navigate the river, producing a wake. The vehicle is displayed from multiple angles on land. A man stands beside a yellow amphibious vehicle on land, with close-ups of its mechanical components and propeller.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4602,
      0.4796,
      0.4853,
      0.478,
      0.448,
      0.478,
      0.4856,
      0.4747,
      0.4831,
      0.4945
     ]
    },
    {
     "text": "The camera focuses on the vehicle's engine, showcasing detailed components like pipes and wiring. It transitions to a man standing next to a yellow hydrofoil vehicle labeled \"HYDROCAR,\" which is positioned on a concrete surface. The vehicle continues to navigate the river, producing a wake.",
     "kind": "multi",
     "source": "3 sentences merged (Tarsier2)",
     "sims": [
      0.4631,
      0.4739,
      0.4802,
      0.4787,
      0.4604,
      0.4693,
      0.4771,
      0.4657,
      0.4816,
      0.4919
     ]
    },
    {
     "text": "The flames burn in the background, creating a contrast between the dark silhouette of the hand and the bright fire.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "5wXdiAhb6PY",
     "sims": [
      0.2294,
      0.2132,
      0.2268,
      0.2317,
      0.2196,
      0.2205,
      0.2165,
      0.2218,
      0.2263,
      0.2453
     ]
    },
    {
     "text": "The video shows a narrow tunnel with rough, rocky walls.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "jFJzpc5IoHw",
     "sims": [
      0.268,
      0.2416,
      0.2571,
      0.2579,
      0.2591,
      0.2516,
      0.2629,
      0.2463,
      0.2461,
      0.2801
     ]
    }
   ]
  },
  {
   "id": "EuTT09lpMiA_00:02:07.367_00:03:36.633",
   "ytId": "EuTT09lpMiA",
   "title": "Engine clutch repair",
   "thumb": "static/images/maxsim/EuTT09lpMiA/thumb.jpg",
   "frames": [
    "static/images/maxsim/EuTT09lpMiA/frame_0.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_1.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_2.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_3.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_4.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_5.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_6.jpg",
    "static/images/maxsim/EuTT09lpMiA/frame_7.jpg"
   ],
   "subcaptions": [
    {
     "text": "Two circular metal pieces with springs are held up for inspection.",
     "kind": "single",
     "source": "Qwen3-VL sentence 4",
     "sims": [
      0.4467,
      0.4826,
      0.4296,
      0.4473,
      0.4383,
      0.4249,
      0.4308,
      0.4186,
      0.3887,
      0.4347
     ]
    },
    {
     "text": "The person shows two screws in their hand. A cloth is used to clean the area. The mechanical device, which has a red and silver body with the word 'HONDA' on it, is displayed without its cover.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4792,
      0.4653,
      0.477,
      0.4622,
      0.4702,
      0.4689,
      0.4771,
      0.4795,
      0.4631,
      0.486
     ]
    },
    {
     "text": "The mechanical device, which has a red and silver body with the word 'HONDA' on it, is displayed without its cover.",
     "kind": "single",
     "source": "Tarsier2 sentence 3",
     "sims": [
      0.4376,
      0.427,
      0.4616,
      0.4345,
      0.4476,
      0.44,
      0.4438,
      0.4416,
      0.4331,
      0.453
     ]
    },
    {
     "text": "The person uses a tool to further adjust the internal parts of the device. Subsequently, a tool is used to adjust an internal part within the component, followed by tightening screws to secure it in place.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4295,
      0.4377,
      0.4652,
      0.464,
      0.4655,
      0.4655,
      0.4746,
      0.4655,
      0.4039,
      0.4503
     ]
    },
    {
     "text": "The person displays the removed screws in their hand. A cloth is used to clean the area. The mechanical device, which has a red and silver body with the word 'HONDA' on it, is displayed without its cover.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.479,
      0.4665,
      0.4835,
      0.4685,
      0.4761,
      0.4748,
      0.4831,
      0.484,
      0.4651,
      0.4902
     ]
    },
    {
     "text": "Two brake pads are shown and compared. Two circular metal pieces with springs are held up for inspection.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4488,
      0.4866,
      0.4321,
      0.4391,
      0.4363,
      0.4232,
      0.4236,
      0.4275,
      0.402,
      0.4452
     ]
    },
    {
     "text": "Two circular metal pieces with springs are held up for inspection. Two brake pads are shown and compared. A circular component with a spring is also shown.",
     "kind": "single",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4597,
      0.493,
      0.4495,
      0.4596,
      0.4547,
      0.4411,
      0.4444,
      0.4441,
      0.4099,
      0.4569
     ]
    },
    {
     "text": "The person tightens the components with a tool. The person shows two screws in their hand. A person uses a tool to remove a component from a mechanical device.",
     "kind": "multi",
     "source": "3 sentences merged (Tarsier2)",
     "sims": [
      0.4677,
      0.4704,
      0.4724,
      0.4721,
      0.4717,
      0.4738,
      0.4751,
      0.4671,
      0.4338,
      0.4779
     ]
    },
    {
     "text": "A cloth is used to clean the area.",
     "kind": "single",
     "source": "Qwen3-VL sentence 7",
     "sims": [
      0.3924,
      0.3878,
      0.3881,
      0.3812,
      0.3877,
      0.3809,
      0.4139,
      0.4291,
      0.3681,
      0.3881
     ]
    },
    {
     "text": "The mechanical device, which has a red and silver body with the word 'HONDA' on it, is displayed without its cover. A circular component with a spring is also shown. The person shows two screws in their hand.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4725,
      0.4752,
      0.4768,
      0.4664,
      0.4733,
      0.4645,
      0.4674,
      0.4626,
      0.4529,
      0.4817
     ]
    },
    {
     "text": "The person tightens the components with a tool.",
     "kind": "single",
     "source": "Tarsier2 sentence 7",
     "sims": [
      0.4206,
      0.456,
      0.4587,
      0.4594,
      0.4567,
      0.4562,
      0.4699,
      0.4574,
      0.4076,
      0.4484
     ]
    },
    {
     "text": "The person shows two screws in their hand. The mechanical device, which has a red and silver body with the word 'HONDA' on it, is displayed without its cover.",
     "kind": "multi",
     "source": "2 sentences merged (Tarsier2)",
     "sims": [
      0.4678,
      0.4585,
      0.4696,
      0.4523,
      0.4605,
      0.4574,
      0.4568,
      0.4529,
      0.4518,
      0.4742
     ]
    },
    {
     "text": "In the background, there are strawberries in a bowl and a tomato.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "rSaYi_4ZY3s",
     "sims": [
      0.275,
      0.2981,
      0.2829,
      0.2741,
      0.2893,
      0.2848,
      0.2705,
      0.2795,
      0.3241,
      0.303
     ]
    },
    {
     "text": "A person is seen operating a food chopper, pressing down on the lid to chop green vegetables inside the container.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "NdcNW8AcKe4",
     "sims": [
      0.3273,
      0.3344,
      0.3344,
      0.3279,
      0.3348,
      0.3286,
      0.3253,
      0.3334,
      0.3097,
      0.346
     ]
    }
   ]
  },
  {
   "id": "sJ4OYT5Md_E_00:00:00.000_00:00:45.312",
   "ytId": "sJ4OYT5Md_E",
   "title": "Humidifier ad montage",
   "thumb": "static/images/maxsim/sJ4OYT5Md_E/thumb.jpg",
   "frames": [
    "static/images/maxsim/sJ4OYT5Md_E/frame_0.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_1.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_2.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_3.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_4.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_5.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_6.jpg",
    "static/images/maxsim/sJ4OYT5Md_E/frame_7.jpg"
   ],
   "subcaptions": [
    {
     "text": "The video begins with a white screen that transitions to a view of a humidifier.",
     "kind": "single",
     "source": "Tarsier2 sentence 1",
     "sims": [
      0.4652,
      0.3784,
      0.3766,
      0.4119,
      0.4104,
      0.4001,
      0.3839,
      0.4274,
      0.4033,
      0.4175
     ]
    },
    {
     "text": "Finally, the video ends with an image of the humidifier. A grand piano is shown in a living room. The family is then shown sitting on a bed, reading a book together with a baby.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4427,
      0.4672,
      0.4818,
      0.4327,
      0.4335,
      0.4503,
      0.4767,
      0.4527,
      0.4775,
      0.4865
     ]
    },
    {
     "text": "A couple reads a book to a baby on a bed.",
     "kind": "single",
     "source": "Qwen3-VL sentence 4",
     "sims": [
      0.36,
      0.4565,
      0.4938,
      0.3541,
      0.3567,
      0.3917,
      0.3789,
      0.3757,
      0.41,
      0.4187
     ]
    },
    {
     "text": "A family is seen in a kitchen, with one person chopping vegetables while others observe and assist. A woman in a white cardigan cuts red bell peppers on a kitchen counter while a man, a young girl, and a boy observe her hands performing the cutting motion.",
     "kind": "single",
     "source": "2 sentences merged (Tarsier2 + pos1)",
     "sims": [
      0.3781,
      0.4732,
      0.4116,
      0.381,
      0.3802,
      0.4052,
      0.3948,
      0.3896,
      0.4215,
      0.427
     ]
    },
    {
     "text": "The scene transitions to a snowy landscape with a thermometer and hygrometer. A grand piano is shown in a living room. A family is seen in a kitchen, with one person chopping vegetables while others observe and assist.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4496,
      0.4636,
      0.4451,
      0.4746,
      0.4747,
      0.4446,
      0.4865,
      0.4425,
      0.4852,
      0.4909
     ]
    },
    {
     "text": "A grand piano is shown in a living room. The video then shows an empty room with wooden floors and large windows. The video shows a grand piano in a room with wooden floors and large windows.",
     "kind": "single",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.3833,
      0.3535,
      0.3521,
      0.3651,
      0.3676,
      0.3608,
      0.4686,
      0.3687,
      0.412,
      0.4169
     ]
    },
    {
     "text": "The woman uses a tissue to blow her nose. A woman blows her nose.",
     "kind": "single",
     "source": "2 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.3785,
      0.3859,
      0.3684,
      0.3751,
      0.3772,
      0.4588,
      0.3684,
      0.3769,
      0.3868,
      0.4056
     ]
    },
    {
     "text": "The scene transitions to a snowy landscape with trees, and temperature and humidity gauges are displayed. The woman uses a tissue to blow her nose. A couple reads a book to a baby on a bed.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4312,
      0.4545,
      0.466,
      0.4731,
      0.4742,
      0.466,
      0.4261,
      0.4291,
      0.4733,
      0.4786
     ]
    },
    {
     "text": "A family is seen in a kitchen, with one person chopping vegetables while others observe and assist.",
     "kind": "single",
     "source": "Tarsier2 sentence 3",
     "sims": [
      0.3583,
      0.4679,
      0.401,
      0.3372,
      0.3395,
      0.3805,
      0.3609,
      0.3829,
      0.3896,
      0.3946
     ]
    },
    {
     "text": "The video shows a grand piano in a room with wooden floors and large windows. The video then shows an empty room with wooden floors and large windows.",
     "kind": "single",
     "source": "2 sentences merged (Tarsier2)",
     "sims": [
      0.3797,
      0.354,
      0.3543,
      0.3655,
      0.3678,
      0.3644,
      0.4599,
      0.3659,
      0.4088,
      0.413
     ]
    },
    {
     "text": "A woman is shown lying down with her hand on her head. Next, a family prepares food in the kitchen. Finally, the video ends with an image of the humidifier.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4504,
      0.4599,
      0.4507,
      0.4424,
      0.4429,
      0.4585,
      0.4393,
      0.4577,
      0.4562,
      0.4629
     ]
    },
    {
     "text": "Next, a family prepares food in the kitchen. A woman is shown meditating in a lotus position on a bed. A grand piano is shown in a living room.",
     "kind": "multi",
     "source": "3 sentences merged (Qwen3-VL + Tarsier2)",
     "sims": [
      0.4274,
      0.4601,
      0.4501,
      0.4208,
      0.4223,
      0.4533,
      0.4629,
      0.444,
      0.4628,
      0.4657
     ]
    },
    {
     "text": "The dog emerges, walks around the table, and returns under the table multiple times, continuing to sniff.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "aFeX_c6_yfU",
     "sims": [
      0.3262,
      0.3194,
      0.299,
      0.3174,
      0.3247,
      0.306,
      0.3276,
      0.3156,
      0.3278,
      0.341
     ]
    },
    {
     "text": "The rink is surrounded by red barriers.",
     "kind": "negative",
     "source": "sentence from another training video",
     "fromId": "Ffh_phd236E",
     "sims": [
      0.2727,
      0.3206,
      0.2823,
      0.3101,
      0.3103,
      0.287,
      0.3067,
      0.2865,
      0.3413,
      0.33
     ]
    }
   ]
  }
 ]
};
