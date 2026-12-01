# A05 checkpoint — a fixed-level gain below (N^{1+delta/2}) closes the fixed-ratio high branch

A05's matching selector upgrades to a deterministic coloring:

If every nonzero scalar level has at most (B) four-distinct records, the roots can be partitioned into
[
qll B^{1/4}
]
classes, every one hereditary weighted-(Lambda(8)) good.

Proof: a monochromatic (L)-matching has probability (q^{1-4L}); there are (O(M^3B^L)) candidates, so (L=Clog M) works when (q^4ge4B).

Combine this with the fixed-ratio high-fold core (C_0), where for arbitrary small (arepsilon)
[
|C_0|ge N^{1-arepsilon},qquad
|4P(C_0)|le N^{3-delta/2+o(1)}.
]
One good color intersects (C_0) in
[
N^{(3-	heta)/4-arepsilon-o(1)}
]
points if (Ble N^{1+	heta+o(1)}).  Hereditary goodness forces its four-sumset to have size
[
ge N^{3-	heta-4arepsilon-o(1)}.
]
Therefore the high branch is impossible whenever
[
	heta<delta/2
]
with a fixed margin.

**Cross-workstream target:** A07 does not need to reach the full linear fixed-level theorem to close a fixed (N^{5+delta}) high branch; any exponent (1+	heta<1+delta/2) suffices.
