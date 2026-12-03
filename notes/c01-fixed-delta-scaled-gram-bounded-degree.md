# RETRACTED — fixed-delta 24² scaled-Gram product argument

**Status: RETRACTED APPLICATION.** The one-chord fixed-output-score bound proved in the former version is valid, but multiplying two independent one-chord bounds to obtain a (24^2=576) degree bound for the actual A01 conditional-state Gram kernel is invalid.

The reason is structural: in
[
A_g(gamma,r,s)=N_g^{-1}L_g(gamma,r,s)L_g(gamma,s,r),
]
the two physical chords share the same frequency pair ((r,s)). After comparing with
((lambda r,lambda^{-1}s)), orthogonality gives two equations for **sums of pair potentials**, not two independent one-chord scaled-potential systems.

Use the corrected theorem in
`notes/c01-shared-frequency-scaled-gram-repair.md`.

The valid replacement is:

- for the true shared-frequency A01 Gram, in alternate B09/C01 pair coordinates,
  [
  Phi(U_0)=lambdaPhi(V_1),qquad
  Phi(U_1)=lambdaPhi(V_0);
  ]
- after fixing the compressed inner endpoint (V=(V_0,V_1)) and one true dual-hyperbola scaling (lambda), the outer pair vertices are determined up to the genuine ((T,Phi)) pair-code fibre, hence only (M^{o(1)}) physical completions;
- no bounded-degree theorem for the union over all (lambda) or all row differences (delta) is claimed.

Do not use the former (576)-degree statement or its (O(n^{-2})) fixed-(delta) weighted conclusion in any downstream proof.
