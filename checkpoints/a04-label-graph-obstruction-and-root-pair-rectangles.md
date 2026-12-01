# A04 checkpoint: label-only graph inverse is false; actual root-pair rectangles are abundant

**PROVED.**

1. There is an explicit finite-field affine-line model that simultaneously realizes the current heavy-branch exponents
   [
   |mathcal R|asymp n^4,quad
   m_tasymp n^{1+delta/2},quad
   mathsf H(t)asymp n^{delta/2},quad
   mathsf D(t),mathsf R(t)asymp n^{1+delta/2},
   ]
   [
   #(t,h)asymp n^3,quad
   #(t,h,q)asymp n^4,
   ]
   together with
   [
   sum_{t,h}m_{t,h}^2asymp n^5,qquad
   sum_{t,h,q}m_{t,h,q}^2,sum_{t,R}m_{t,R}^2asymp n^4,
   ]
   while the level-defect graph is (C_4)-free and every fixed-level (h-q) or (h-R) graph is a union of stars with leaf labels.  Therefore current support/collision data alone cannot justify DRC, large codegree, or mixed-cycle forcing.

2. The actual root representation has extra structure absent from that model.  Mapping
   [
   (x,y,z,w)mapsto ((x,w),(y,z))
   ]
   turns (n^{4-o(1)}) distinct marked records into an almost-dense bipartite graph on at most (n^2+n^2) pair vertices.  Cauchy gives (n^{8-o(1)}) genuine (C_4)'s, and after deleting root coincidences there are still (n^{8-o(1)}) rectangles with eight distinct underlying roots.

3. On every such rectangle the three actual labels satisfy simultaneous parallelogram identities
   [
   Delta_square t=Delta_square h=Delta_square q=0,
   ]
   while (R) is tied to them by
   [
   12aR=a h^4+3a q^2-4ht+4bhq+4ch^2.
   ]

**Impact.**  A04 should stop trying to force short cycles from the broad ((t,h,q,R)) support graph alone.  The next viable graph inverse is a colored root-pair rectangle transfer retaining heavy scalar/prime marks.

Proof and exact model: [note](../notes/a04-label-graph-obstruction-and-root-pair-rectangles.md).  Finite regression: [experiment](../experiments/a04_affine_graph_obstruction.py).
