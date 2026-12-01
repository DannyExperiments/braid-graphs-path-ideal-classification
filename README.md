# A path-poset classification of triangle-free braid graphs

[![Exact diagnostic](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/braid-graphs-path-ideal-classification/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24722096-blue)](https://doi.org/10.5281/zenodo.24722096)

A finite graph is a braid graph of a reduced expression in a simply-laced triangle-free Coxeter system exactly when it is the undirected cover graph of $J(P)$ for a finite poset $P$ whose Hasse graph is a path forest.

[Full manuscript](paper/main.pdf) · [Q4647 proof](proof/Q4647.md) · [An independent geometric proof for affine type A2](proof/AFFINE-A2.md) · [Original source](https://arxiv.org/abs/2408.16839) · [Literature for Q4647](audits/LITERATURE.md)

The prior diameter equality and distributive-lattice representation are credited to the NORCOM announcement. The affine A2 companion gives an independent geometric proof of a consequence of Billey–Chau–Liu, Theorem 1.3.

## Explore the worked example

![One forbidden pair orients each path edge](figures/guide.gif)

If vertex 2 is in the ideal, vertices 1 and 3 must be included. Whenever both settings of one bit are legal, changing that bit corresponds to one braid move.

[Open the offline interactive guide](figures/guide.html)

## Verification

The Lean scope is the adjacent binary constraints, including the flip criterion for a shared endpoint. [Replay instructions](REPRODUCIBILITY.md) · [Internal mathematical review](audits/REFEREE.md) · [AI assistance](AI_DISCLOSURE.md)
