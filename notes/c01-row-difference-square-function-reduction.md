# C01 checkpoint 02 — the outer-anchor problem is a row-difference square function

**Status: PROVED exact reduction / target equivalence at the required exponent.**  
The scalar eighth remains open. This checkpoint identifies the precise outer square function left after checkpoint 01 pays the fixed-outer inner realignment.

## 1. Exact fixed-\((p,t)\) row variables

Fix a good first prime \(p\) and a nonzero exact level \(t\) with \(p\mid t\). For the original A01 score rows put
\[
a_g(t):=\frac{C_g(t)}{N_g}\ge 0.
\tag{1}
\]
Then
\[
\boxed{
W_p(t)=\frac1{n^2}\sum_g a_g(t).
}
\tag{2}
\]

The standard binary-score multiplicity gives uniformly
\[
0\le a_g(t)\le D=M^{o(1)}.
\tag{3}
\]

The fixed-prime conditional walk has total positive mass at most one, so
\[
\sum_t W_p(t)\le 1.
\tag{4}
\]

## 2. The B09 crossed residue is exactly the row difference

Take two original row transitions on the same exact level \(t\), with row colors \(g,h\). In B09's A04 switch the crossed transition level is
\[
t_+=\delta+pK,\qquad \delta=g-h\pmod p,
\tag{5}
\]
and the opposite crossed transition has residue \(-\delta\).

Thus the natural outer variable of the nonzero-level B09 operator is precisely the additive row difference
\[
\boxed{\delta=g-h.}
\tag{6}
\]

Define the weighted row-difference correlation
\[
\boxed{
D_{p,t}(\delta)
:=
\sum_g a_g(t)a_{g-\delta}(t),
\qquad \delta\in\mathbf F_p.
}
\tag{7}
\]

Then, identically,
\[
\boxed{
\sum_{\delta\in\mathbf F_p}D_{p,t}(\delta)
=
\left(\sum_g a_g(t)\right)^2.
}
\tag{8}
\]

The \(\delta=0\) term is
\[
D_{p,t}(0)=\sum_g a_g(t)^2
\le D\sum_g a_g(t)
\tag{9}
\]
by (3).

So the full same-level row covariance has been rewritten in the exact variable seen by B09, without changing any \(N_g^{-1}\) factor.

## 3. Sidon-scale weighted difference energy closes one \((p,t)\) cell

Assume the nonzero crossed residues satisfy
\[
\boxed{
\sum_{\delta\ne0}D_{p,t}(\delta)^2
\le n^{2+o(1)}.
}
\tag{10}
\]
At the first-prime scale
\[
p=n^{2+o(1)}.
\tag{11}
\]

By Cauchy,
\[
\sum_{\delta\ne0}D_{p,t}(\delta)
\le
\sqrt p
\left(
\sum_{\delta\ne0}D_{p,t}(\delta)^2
\right)^{1/2}
\le n^{2+o(1)}.
\tag{12}
\]

Put
\[
S:=\sum_g a_g(t).
\]
Using (8), (9), and (12),
\[
S^2
\le DS+n^{2+o(1)}.
\tag{13}
\]
Hence
\[
\boxed{
S\le n^{1+o(1)}.
}
\tag{14}
\]
Substituting into (2),
\[
\boxed{
W_p(t)\le n^{-1+o(1)}.
}
\tag{15}
\]

This is exactly the pointwise bound needed at the fixed-prime level.

## 4. Pointwise cell control gives the full normalized A01 target

From (4) and (15),
\[
\sum_{t\ne0}W_p(t)^2
\le
\left(\max_{t\ne0}W_p(t)\right)
\sum_t W_p(t)
\le n^{-1+o(1)}.
\tag{16}
\]

There are \(n^{2+o(1)}\) usable first primes at fixed ratio, so
\[
\boxed{
\sum_p\sum_{t\ne0}W_p(t)^2
\le n^{1+o(1)}.
}
\tag{17}
\]

Equation (17) is the normalized colored-energy upper target isolated in A01. Equivalently, after restoring the original covariance notation, it gives the required \(n^{-1+o(1)}\) scale after the outer \(n^{-4}\) normalization.

No extra \(n^{-4}\) is inserted if the root coefficients have already been \(\ell^2\)-normalized; this uses the bookkeeping correction in B09 checkpoint 12.

## 5. Unweighted near-Sidon active rows are a sufficient structural theorem

Let
\[
G_{p,t}:=\{g:C_g(t)>0\}
\tag{18}
\]
and let
\[
r_G(\delta)
=
\#\{(g,h)\in G_{p,t}^2:g-h=\delta\}.
\]
By (3),
\[
D_{p,t}(\delta)\le D^2r_G(\delta).
\tag{19}
\]

Therefore the unweighted additive-energy estimate
\[
\boxed{
E^+_{\ne0}(G_{p,t})
:=
\sum_{\delta\ne0}r_G(\delta)^2
\le n^{2+o(1)}
}
\tag{20}
\]
implies (10), because \(D=M^{o(1)}\).

So one clean sufficient theorem is:

> Every endpoint-disjoint heavy same-\((p,t)\) active-row set has nonzero additive difference energy at the Sidon scale \(n^{2+o(1)}\).

This is stronger than merely proving
\[
|G_{p,t}|\le n^{1+o(1)},
\]
but it is aligned with the B09 crossed residue and hence is a natural square-function target.

A still stronger sufficient estimate is
\[
\max_{\delta\ne0}D_{p,t}(\delta)\le n^{o(1)}.
\tag{21}
\]
It is not needed; the \(L^2_\delta\) estimate (10) is the exact Cauchy-scale requirement.

## 6. Why the diagonal does not need a separate theorem

The desired B09 branch has \(\delta\ne0\). Equation (9) shows the omitted diagonal obeys
\[
D_{p,t}(0)\le DS.
\]
Thus once the nonzero crossed part is \(n^{2+o(1)}\) in total by (12), the diagonal term can be absorbed into the quadratic inequality (13).

This matches the repository architecture:
- equal-row / self-energy is already paid;
- the live residual is different-row covariance;
- B09 is invoked only on nonzero crossed residue.

## 7. Interface with checkpoint 01

Checkpoint 01 proved that, after fixing the alternate outer pair \(O\), the inner B09-to-A01 realignment has only \(M^{o(1)}\) Schur loss.

The remaining varying-\(O\) coherence is therefore exactly the problem of bounding (10): the outer anchors carry original row colors \(g,h\), and the crossed B09 phase line is indexed by their difference \(\delta\).

The phase sums, exact lift, and A02 code branches may remain Hilbert coordinates. B09 checkpoint 12 already shows their direct-sum resummation has no cardinality loss.

Thus C01 no longer needs an abstract “commutator of two unexplained projections”. It needs a row-weighted \(\delta\)-square-function estimate.

## 8. A08 negative control

The known A08 affine critical-height family has, up to a nonzero scalar,
\[
g_r\equiv r^3\pmod p
\]
for \(p\equiv2\pmod3\).

At the repository fixture
\[
p=10007,\qquad 1\le r\le100,
\]
the full 100-point cubic row set has:
- maximum nonzero difference multiplicity \(6\);
- nonzero difference energy \(19604\);
- total difference energy \(29604\), where the extra \(10000\) is the diagonal \(\delta=0\).

So the nonzero energy is \(<2n^2\) in this finite fixture. This is only a regression / negative control, not an asymptotic proof. It shows that the proposed Sidon-scale target is compatible with the sharp linear A08 mechanism rather than being immediately falsified by it.

## 9. IMPACT / OBSTRUCTION / NEXT

**IMPACT.** The C01 outer coherence is now reduced to one explicit weighted additive-energy inequality (10) in the exact B09 crossed residue \(\delta=g-h\). Proving it closes the fixed-prime normalized target with the original \(1/N_g\) weights intact.

**OBSTRUCTION.** A static norm estimate for the row projection cannot imply (10); A01 already has an actual cubic Sidon-core example with static operator norm \(n^{-1-o(1)}\). The needed information is the simultaneous same-\(t\) origin of the active rows and the crossed B09/A02 phase/lift code.

**NEXT.**
1. Expand \(D_{p,t}(\delta)^2\) as four original A01 rows / sixteen physical roots.
2. Use the B09 fixed-\(\delta\) paired phase operator before absolute values.
3. Test whether the A02 fixed-outer code or B03 full-lift label gives subpower codegree for a fixed nonzero \(\delta\).
4. If a fixed-\(\delta\) codegree bound is false, isolate its growing extremizers and pass to the cycle-rich surplus guaranteed by A01's maximal-excess bootstrap.

No global STATUS/HANDOFF file is edited.
