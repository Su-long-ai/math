# C01 checkpoint 15 — every exact \((p,t)\) cell has \(n^{-1}\) joint switching/product collision energy

**Status: PROVED homogeneous exact-level joint-label dispersion.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

Checkpoint 14 proves an \(n^{-1+o(1)}\) Kloosterman/dual-hyperbola
energy bound for the full first-prime three-code measure while retaining
the switching residue \(\Delta C\).

This checkpoint makes the estimate **homogeneous in one exact scalar
level \(t\)**.  That is the form needed by A01's same-\((p,t)\) collision
reservoir.

Let
\[
E_{p,t}
\]
be any retained same-prime, exact-level family with genuine positive
conditional weights
\[
\lambda_e\ge0,\qquad
W:=W_p(t)=\sum_{e\in E_{p,t}}\lambda_e\le1,
\qquad
\lambda_e\le n^{-2}.
\tag{1}
\]

Push it to the modular three-code
\[
(C,A,B)\in\mathbf F_p^3
\]
and write the resulting positive measure as
\[
f_t(C,A,B).
\]

The three-code fibre is at most \(36\).

## 1. Homogeneous code and projection bounds

Since one three-code cell contains at most \(36\) physical atoms,
\[
\boxed{
\|f_t\|_2^2
\le
36n^{-2}W.
}
\tag{2}
\]

Forget \(C\):
\[
m_t(A,B)=\sum_Cf_t(C,A,B).
\]
Exactly as in checkpoint 14, a fixed modular \((A,B)\) contains at most
\(12n\) physical records.  Hence
\[
\|m_t\|_\infty\le \frac{12}{n}.
\]
Together with \(\|m_t\|_1=W\),
\[
\boxed{
\|m_t\|_2^2\le \frac{12W}{n}.
}
\tag{3}
\]

Likewise the \((C,A)\) and \((C,B)\) projections satisfy
\[
\boxed{
\|m_{t,CA}\|_2^2,\ \|m_{t,CB}\|_2^2
\le \frac{6W}{n}.
}
\tag{4}
\]

No assumption on the distribution of the exact \(t\)-cell is used.

## 2. Fourier in \(C\)

Define
\[
h_{\gamma,t}(A,B)
=
\sum_C f_t(C,A,B)e_p(-\gamma C)
\]
and
\[
a_{\gamma,t}
=
\|h_{\gamma,t}\|_2^2.
\]

Equation (3) gives
\[
\boxed{
a_{\gamma,t}\le \frac{12W}{n}.
}
\tag{5}
\]

Parseval in \(C\), using (2), gives
\[
\boxed{
\sum_\gamma a_{\gamma,t}
=
p\|f_t\|_2^2
\le
\frac{36pW}{n^2}.
}
\tag{6}
\]

Therefore
\[
\boxed{
\sum_\gamma a_{\gamma,t}^2
\le
\frac{432pW^2}{n^3}.
}
\tag{7}
\]

Also
\[
\boxed{
\|h_{\gamma,t}\|_1\le W.
}
\tag{8}
\]

## 3. Nonzero dual-hyperbola block

For \(\kappa\ne0\), put
\[
S_{\gamma,\kappa,t}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f_t(\gamma,r,s)|^2.
\]

The same complete Kloosterman estimate as checkpoint 14 gives
\[
\boxed{
S_{\gamma,\kappa,t}
\le
p\,a_{\gamma,t}
+
2\sqrt p\,W^2.
}
\tag{9}
\]

Since every nonzero \((r,s)\) lies on exactly one dual hyperbola,
\[
\sum_{\kappa\ne0}S_{\gamma,\kappa,t}
\le
p^2a_{\gamma,t}.
\tag{10}
\]

Thus
\[
\sum_{\kappa\ne0}S_{\gamma,\kappa,t}^2
\le
p^3a_{\gamma,t}^2
+
2p^{5/2}W^2a_{\gamma,t}.
\tag{11}
\]

Sum \(\gamma\), divide by the joint-label Gram normalization \(p^3\),
and insert (6)--(7):
\[
\boxed{
E^{\ne0}_{p,t}
\le
\frac{432pW^2}{n^3}
+
\frac{72\sqrt p\,W^3}{n^2}.
}
\tag{12}
\]

At the genuine first-prime scale
\[
p=n^{2+o(1)},
\]
and since \(W\le1\),
\[
\boxed{
E^{\ne0}_{p,t}
\ll
n^{-1+o(1)}W^2.
}
\tag{13}
\]

## 4. Coordinate axes remain lower order

The axis calculation from checkpoint 14 also homogenizes.

Let
\[
F_{\gamma,t}(r,s)
=
|\widehat f_t(\gamma,r,s)|^2.
\]
For the \(r=0\) or \(s=0\) blocks define \(R_{\gamma,t}\) and
\(Q_{\gamma,t}\) as before.

From (4),
\[
\sum_\gamma b_{\gamma,t}
\le
\frac{6pW}{n},
\]
while trivially
\[
b_{\gamma,t}\le W^2.
\]
Hence
\[
\sum_\gamma R_{\gamma,t}^2,
\ \sum_\gamma Q_{\gamma,t}^2
\le
\frac{6p^3W^3}{n}.
\tag{14}
\]

At the origin,
\[
|\widehat f_t(\gamma,0,0)|\le W,
\]
so the crude bound
\[
\sum_\gamma F_{\gamma,t}(0,0)^2
\le pW^4
\tag{15}
\]
already suffices.

With the exact \(p^{-5}\) product-fibre normalization, (14)--(15) give
\[
\boxed{
E^{\rm axis}_{p,t}
\ll
\frac{W^4}{p}
+
\frac{W^3}{pn}.
}
\tag{16}
\]

At \(p=n^{2+o(1)}\),
\[
E^{\rm axis}_{p,t}
\ll
n^{-2+o(1)}W^2.
\tag{17}
\]

Combining (13) and (17),
\[
\boxed{
E^{\rm joint}_{p,t}
\ll
n^{-1+o(1)}W_p(t)^2.
}
\tag{18}
\]

## 5. Difference-label formulation

Let
\[
q_{p,t}(c,w)
\]
be the positive weighted mass of ordered pairs
\[
(e_0,e_1)\in E_{p,t}^2
\]
whose modular labels satisfy
\[
\Delta C=c,\qquad
W_\square=w,
\]
after the already-paid zero-coordinate sectors are separated in the
standard way.

Then
\[
\sum_{c,w}q_{p,t}(c,w)
=
W_p(t)^2
\tag{19}
\]
(up to those paid sectors), while checkpoint 14's exact Fourier identity
and (18) give
\[
\boxed{
\sum_{c,w}q_{p,t}(c,w)^2
\ll
n^{-1+o(1)}W_p(t)^2.
}
\tag{20}
\]

Therefore Cauchy forces
\[
\boxed{
|\operatorname{supp} q_{p,t}|
\gg
n^{1-o(1)}W_p(t)^2.
}
\tag{21}
\]

In particular, on every genuinely heavy cell with
\[
W_p(t)=n^{-o(1)},
\]
the same-\((p,t)\) collision mass occupies at least
\[
\boxed{n^{1-o(1)}}
\]
distinct joint modular labels
\[
(\Delta_{\rm sw}\bmod p,\ W_\square\bmod p).
\tag{22}
\]

More generally, the mass on joint-label cells of weight
\[
q_{p,t}(c,w)>n^{-1+\rho}W_p(t)
\]
is at most
\[
n^{-\rho+o(1)}W_p(t)
\]
by (20).

## 6. What this adds to the same-prime collision reservoir

A01's same-prime collision theorem gives a super-fifth-scale family of
same-\((p,t)\) pairs, and the A02 switching bridge applies after the paid
degeneracies are removed.

Checkpoint 15 says such a family cannot simultaneously concentrate in a
small menu of the two modular switching coordinates:
\[
(\Delta_{\rm sw},W_\square).
\]

So the surviving obstruction is stronger than the old zero-score statement:

> a counterexample must have a **broad** joint switching/product label
> distribution inside its heavy exact cells, yet after summing the
> switching coordinate it must still create the large \(\gamma=0\)
> character mode.

Any closure may therefore assume both:
1. broad joint-label support from (20)--(22);
2. anomalous coherence only after the projection
   \((c,w)\mapsto w\).

That is exactly an inverse problem for projection collapse, not for the
full three-code Gram.

## 7. Successor

The next useful theorem should quantify how much joint-label mass can
collapse under
\[
(c,w)\longmapsto w
\]
when the same pairs also carry A02's affine-center code
\[
w=-6L(c-\Theta)
\]
and the exact first-prime / cofactor provenance.

A purely positive estimate on one \(w\)-bucket is known to stop at the
linear \(n\)-fibre.  The new information is that any bad projected bucket
must now absorb mass coming from \(n^{1-o(1)}\) distinct **joint**
\((c,w)\)-cells across the heavy-cell reservoir.  This is the correct
place to use a non-coboundary cofactor or multi-prime code.

No scalar-eighth closure is claimed.
