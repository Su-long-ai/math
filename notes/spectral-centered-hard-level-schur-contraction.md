# Spectral branch — centered hard-level covariance is a completely contractive Schur multiplier

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED exact operator bridge. The unrestricted scalar eighth remains OPEN.**

The current main integrator gives the exact centered hard-level kernel
\[
K^\circ(t,t')
=
R_{t'-t}-\frac{R_tR_{t'}}{R_0}
=
R_0\,
\langle \psi_t,\psi_{t'}\rangle_{L^2(\mu)},
\]
where
\[
d\mu(\alpha)=\frac{|S(\alpha)|^4}{R_0}\,d\alpha,
\qquad
\psi_t(\alpha)=e(-\alpha t)-\frac{R_t}{R_0}.
\]

This note records the operator-theoretic consequence needed by the signed
branch:

> after the forced rank-one principal scalar piece is legally separated at
> the Hilbert/operator stage, multiplying any physical block operator by the
> normalized centered kernel \(K^\circ/R_0\) is a completely contractive
> Schur multiplier.

Therefore centered scalar covariance can be carried through the literal-B09,
full-frequency, outer-record and weighted physical operators without an
extra effective-rank or Fourier-selection loss.

This does **not** make the illegal subtraction inside a positive path count
legal. The principal piece must still be routed separately before this
multiplier is used.

---

## 1. The centered scalar phases have norm at most one

Put
\[
m_t=\frac{R_t}{R_0}
=
\mathbb E_\mu e(-\alpha t)
\]
and
\[
\psi_t(\alpha)=e(-\alpha t)-m_t.
\]

Then
\[
\mathbb E_\mu\psi_t=0
\]
and
\[
\begin{aligned}
\|\psi_t\|_{L^2(\mu)}^2
&=
\mathbb E_\mu|e(-\alpha t)-m_t|^2\\
&=
1-|m_t|^2\\
&\le1.
\end{aligned}
\tag{1}
\]

Moreover
\[
\boxed{
G(t,t')
:=
\langle\psi_t,\psi_{t'}\rangle
=
\frac{K^\circ(t,t')}{R_0}.
}
\tag{2}
\]

Thus \(G\) is positive semidefinite and
\[
0\le G(t,t)\le1.
\tag{3}
\]

---

## 2. Scalar Schur contraction

Let \(\mathcal T\) be any finite set of exact hard levels and let
\[
A=(A_{t,t'})_{t,t'\in\mathcal T}
\]
be an arbitrary complex matrix.

Define
\[
V:\ell^2(\mathcal T)\longrightarrow
\ell^2(\mathcal T)\otimes L^2(\mu)
\]
by
\[
V e_t=e_t\otimes\psi_t.
\tag{4}
\]

By (1),
\[
\|V\|\le1.
\tag{5}
\]

A direct matrix-entry calculation gives
\[
\begin{aligned}
\langle e_t,V^*(A\otimes I)V e_{t'}\rangle
&=
A_{t,t'}\langle\psi_t,\psi_{t'}\rangle\\
&=
G(t,t')A_{t,t'}.
\end{aligned}
\]

Hence
\[
\boxed{
G\circ A
=
V^*(A\otimes I)V.
}
\tag{6}
\]

Therefore
\[
\boxed{
\|G\circ A\|_{2\to2}
\le
\|A\|_{2\to2}.
}
\tag{7}
\]

No cardinality of \(\mathcal T\), effective rank, or choice of Fourier
frequency appears.

---

## 3. Complete contraction for physical Hilbert blocks

The signed application is operator-valued.

For each exact hard level \(t\), let \(\mathsf H_t\) be its full physical
Hilbert state space. It may retain

- original row records and reciprocal-row weights;
- outer records;
- exact lifts and carry;
- literal B09 transition data;
- graph-gap/full-frequency coordinates;
- root-private masks and physical provenance.

Let
\[
\mathsf H=\bigoplus_{t\in\mathcal T}\mathsf H_t
\]
and let
\[
\mathsf A=(\mathsf A_{t,t'})
\]
be any bounded physical block operator on \(\mathsf H\).

Define
\[
\mathsf V:
\mathsf H\longrightarrow
\mathsf H\otimes L^2(\mu)
\]
by
\[
\mathsf V(h_t)=h_t\otimes\psi_t
\]
on the \(t\)-summand.

Again
\[
\|\mathsf V\|\le1.
\tag{8}
\]

Then
\[
\boxed{
\left(
G(t,t')\mathsf A_{t,t'}
\right)_{t,t'}
=
\mathsf V^*(\mathsf A\otimes I)\mathsf V.
}
\tag{9}
\]

Consequently
\[
\boxed{
\left\|
\left(
\frac{K^\circ(t,t')}{R_0}\,
\mathsf A_{t,t'}
\right)_{t,t'}
\right\|
\le
\|\mathsf A\|.
}
\tag{10}
\]

Because the same factorization remains valid after tensoring an arbitrary
auxiliary matrix algebra, the Schur multiplier is completely contractive.

---

## 4. Original weights and projection order are untouched

Equation (9) acts only on the exact hard-level block index.

Inside every block, the physical operator \(\mathsf A_{t,t'}\) is unchanged.
In particular the multiplier does not alter

- the coefficient \(1/(n^4N_gN_h)\);
- which outer record belongs to which side;
- the order of the literal B09 character and full-frequency Gram;
- the sampling normalization of the physical covariance state;
- any exact level/carry constraint already present.

The centered scalar factor is inserted by adjoining the genuine
\(L^2(\mu)\) vector \(\psi_t\), not by replacing physical records or by
Fourier-pigeonholing one \(\alpha\).

Thus the centered scalar covariance is a legal Hilbert decoration before
the B09/full-frequency operator is bounded.

---

## 5. It commutes with diagonal physical phases

Any literal phase which is diagonal on the physical state coordinates acts
as
\[
D\otimes I_{L^2(\mu)}
\]
after the embedding (8).

Hence the already-typed

- opposite literal B09 character;
- graph-gap Fourier phase;
- carry phase;
- row/column gauges

commute with the centered scalar dilation.

No second character/projector is created.

This is important: the scalar centering and the B09 character are distinct
coordinates, but (10) gives only a **legal composition**, not a license to
multiply two formal Parseval normalizations as independent gains.

---

## 6. Exact relation to the hard-level principal subtraction

The original scalar identity is
\[
R_{t'-t}
=
\frac{R_tR_{t'}}{R_0}
+
K^\circ(t,t').
\tag{11}
\]

The first term is rank one in the hard-level indices:
\[
\frac{R_tR_{t'}}{R_0}.
\]

The second term is exactly
\[
R_0\,G(t,t').
\]

Therefore, for any physical block kernel \(\mathsf A_{t,t'}\), once the
principal term has been separately routed,
\[
K^\circ(t,t')\mathsf A_{t,t'}
=
R_0\,
\mathsf V^*(\mathsf A\otimes I)\mathsf V
\]
blockwise.

The entire centered hard-level covariance can therefore be inserted before
positive collapse with operator cost exactly \(R_0\), which is its native
scalar normalization, and with **no additional support/rank loss**.

---

## 7. What this changes in the signed frontier

Before this observation, one possible concern was that even after identifying
the correct centered scalar kernel one would need to

- select a large scalar Fourier frequency \(\alpha\);
- pay the effective rank of the centered hard-level Gram;
- or collapse the hard-level covariance to a scalar before applying B09.

None is necessary for an operator upper.

The correct route is instead:

1. perform the exact principal/centered decomposition (11) at the Hilbert
   stage;
2. route/pay the rank-one principal term separately;
3. retain \(G=K^\circ/R_0\) as the completely contractive Schur decoration
   (9);
4. keep the genuine literal B09/full-frequency physical operator intact;
5. apply the physical contraction to the centered block before any positive
   collapse.

This is exactly compatible with the Hilbert-valued CP35 extension on this
branch.

---

## 8. Remaining non-isometric step

This note does **not** prove that the original positive startup/necklace mass
may simply have \(R_{t'-t}\) replaced entrywise by \(K^\circ(t,t')\).

That replacement is false inside a nonnegative path count.

The live step is still to construct the signed/operator representation in
which the positive scalar source decomposes as

\[
\text{principal physical block}
+
\text{centered physical block}
\]
with the centered block carrying the multiplier (2).

Once that representation is established, the centered scalar factor itself
causes no further norm loss by (10).

So the remaining obstruction has been sharpened from

\[
\text{“centered hard-level effective rank?”}
\]
to

\[
\boxed{
\text{legal principal routing + exact physical block identification}.
}
\]

The unrestricted scalar eighth remains OPEN.
