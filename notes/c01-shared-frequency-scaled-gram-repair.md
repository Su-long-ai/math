# C01 repair — the real shared-frequency scaled Gram has a fixed-scaling 36-fibre at one compressed endpoint

**Status: PROVED corrected algebraic lemma.**  
This note supersedes the invalid two-chord product step in
\`notes/c01-fixed-delta-scaled-gram-bounded-degree.md\`.
It does **not** claim scalar-eighth closure.

## 1. Why the previous \(24^2\) product argument was not the real A01 kernel

For one first-prime score row \(g\), A01 uses
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
e_p\!\left(-\gamma P(x)-r\phi(x)-s\phi(y)\right)
\]
and the true row factor
\[
A_g(\gamma,r,s)
=
\frac1{N_g}
L_g(\gamma,r,s)L_g(\gamma,s,r).
\tag{1}
\]

Thus two physical chords in one conditional state share the **same**
frequency pair \((r,s)\).  In a dual-hyperbola scaled Gram comparison
\[
(r',s')=(\lambda r,\lambda^{-1}s),
\qquad \lambda\in\mathbf F_p^\times,
\tag{2}
\]
additive orthogonality in \(r,s\) gives only two equations for **sums**
of endpoint potentials.  It does not give two independent copies of the
one-chord scaled-potential system.

So the one-chord \(24\)-fibre theorem remains valid, but multiplying it
to \(24^2\) for the actual A01 state was unjustified.

## 2. The exact shared-frequency equations

Take an input row-\(g\) conditional state
\[
e=((x,y),(x',y')),
\qquad
P(x)-P(y)\equiv P(x')-P(y')\equiv g\pmod p,
\tag{3}
\]
and an output row-\(h\) state
\[
e'=((u,v),(u',v')),
\qquad
P(u)-P(v)\equiv P(u')-P(v')\equiv h\pmod p.
\tag{4}
\]

Expanding
\[
A_g(\gamma,r,s)\,
\overline{A_h(\gamma,\lambda r,\lambda^{-1}s)}
\]
and summing over \(r,s\) forces
\[
\boxed{
\phi(x)+\phi(y')
=
\lambda\bigl(\phi(u)+\phi(v')\bigr),
}
\tag{5}
\]
\[
\boxed{
\phi(y)+\phi(x')
=
\lambda^{-1}\bigl(\phi(v)+\phi(u')\bigr).
}
\tag{6}
\]

These are the real scaled-Gram constraints of the conditional-state
kernel.

## 3. They are exactly alternate-pair potential equations

Use the alternate C01/B09 pairing
\[
U_0=(x,y'),\qquad V_0=(y,x'),
\]
\[
U_1=(u',v),\qquad V_1=(v',u),
\tag{7}
\]
and write the pair potential
\[
\Phi(a,b)=\phi(a)+\phi(b).
\]

Then (5)--(6) become
\[
\boxed{
\Phi(U_0)=\lambda\,\Phi(V_1),
\qquad
\Phi(U_1)=\lambda\,\Phi(V_0).
}
\tag{8}
\]

This is a useful exact interface: the true A01 dual-hyperbola scaling acts
on the **same alternate pair vertices** used by C01's B09 re-pairing.

The symbol \(\lambda\) in this note is the A01 dual-hyperbola scaling.
It is **not** B01/B09's Jacobi/cofactor phase
\(\alpha-\alpha^{-1}\).

## 4. The pair-score residues are already fixed by the compressed inner endpoint

Because the two original chords of (3) lie in the same score row,
\[
P(x)-P(y)\equiv P(x')-P(y')\pmod p.
\]
Hence
\[
\boxed{
T(U_0)=T(V_0)\pmod p,
}
\tag{9}
\]
where
\[
T(a,b)=P(a)+P(b).
\]

Likewise (4) gives
\[
\boxed{
T(U_1)=T(V_1)\pmod p.
}
\tag{10}
\]

Thus after the compressed alternate inner endpoint
\[
V=(V_0,V_1)
\]
and one scaling \(\lambda\) are fixed, each outer pair vertex has both
its pair-score residue and its pair-potential fixed:
\[
\bigl(T(U_0),\Phi(U_0)\bigr)
=
\bigl(T(V_0),\lambda\Phi(V_1)\bigr),
\tag{11}
\]
\[
\bigl(T(U_1),\Phi(U_1)\bigr)
=
\bigl(T(V_1),\lambda\Phi(V_0)\bigr).
\tag{12}
\]

## 5. Use the genuine \((T,\Phi)\) pair-code fibre

A01's modular three-code theorem proves, uniformly over good \(p\),
\[
\boxed{
\#\{(a,b)\in\mathbf F_p^2:
T(a,b)=C,\ \Phi(a,b)=A\}
\le 6.
}
\tag{13}
\]

Applying (13) to (11) and (12),
\[
\#U_0\le6,\qquad \#U_1\le6
\]
at the residue level.  Therefore
\[
\boxed{
\#\{(U_0,U_1):
\text{(8)--(10) hold for fixed }(V,\lambda)\}
\le36.
}
\tag{14}
\]

On the critical first-prime scale every residue root has only
\(M^{o(1)}\) physical lifts; on the standard injective A01 root core this
is already absorbed.  Hence the physical statement is
\[
\boxed{
\#\{\text{live outer configurations at fixed }(p,V,\lambda)\}
\le M^{o(1)}.
}
\tag{15}
\]

Any exact-carry, B09 phase/lift, A02-code, endpoint-disjointness, or
orientation restriction only thins this fibre.

## 6. Weighted consequence on one true scaled-Gram slice

On a dyadic original-row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
the genuine covariance atom carries
\[
\frac1{N_gN_h}\asymp\frac1{GH}.
\]

Therefore the reverse weighted degree of one fixed
dual-hyperbola scaling at one compressed endpoint satisfies
\[
\boxed{
D^{\rm Gram}_{G,H}(V;\lambda)
\ll
\frac{M^{o(1)}}{GH}.
}
\tag{16}
\]

So **fixed A01 scaling is never the C01 fan-load obstruction**.
Any polynomial reverse load that survives the current C01 small-row
reductions must spread over polynomially many true dual-hyperbola scaling
values whenever it is seen inside this Gram kernel.

This is a support statement only.  Cardinality of the scaling support by
itself is not cancellation; A08-style matching controls forbid that
shortcut.

## 7. Exact scope

What is now proved:

- the previous \(24^2\) product-degree application is withdrawn;
- the actual shared-frequency Gram equations are (5)--(6);
- in alternate C01 coordinates they become the clean pair-potential
  equations (8);
- fixed compressed endpoint + fixed true A01 scaling has
  \(M^{o(1)}\) physical fibre.

What is **not** proved:

- a lossless sum over all A01 scaling values;
- a bound for the raw positive C01 reverse load without first entering
  the dual-hyperbola Gram;
- an identification of A01 scaling with the B01/B09 Jacobi phase.

## 8. Successor

The useful next question is now precise:

> On the latest \(GH<n^{1+o(1)}\), high-direction/phase-rich C01 branch,
> can the true A01 dual-hyperbola scaling be retained as a Mellin/Hilbert
> coordinate before the C04 high-\(Q\) rectangle mass is collapsed?

If yes, (15) supplies the missing bounded local fibre on every scaling
slice.  If not, the failure is an explicit operator-ordering obstruction,
not an algebraic fibre problem.

No global STATUS/HANDOFF file is edited.
