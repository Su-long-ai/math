# C01 checkpoint — the CRT heavy-strip reservoir retains the exact C02 cross-code at constant loss

**Status: PROVED carrier strengthening. Scalar eighth remains OPEN.**

The new integrator bridge
\`279e40fc8efc7e0b21b78dde831f8002d0ac9e4e\`
starts from a root-private synchronized strip
\[
\mathcal B=\{R_1,\dots,R_K\}
\]
at one exact nonzero q-native level and produces

- \(\Omega(K^3)\) clean two-port walks;
- \(\Omega(K^4)\) clean common-boundary four-edge words.

That bridge deliberately did not require the older C02 cross-code.

This checkpoint shows that on a polynomial heavy strip the **exact C02
cross-code may be restored at constant loss**.

Thus the CRT reservoir and the existing C02/C08 hard cross-code machinery
can be compared on the same physical carrier.

---

## 1. Fixed-center exact-code fibre

Use the existing C02 exact-code theorem:

> at one fixed exact nonzero level \(h\), fixing the center record \(r\) and
> one complete deterministic C02 transition code
> \[
> \lambda(r,s)
> \]
> leaves only
> \[
> D=M^{o(1)}
> \]
> physical outer records \(s\).

Equivalently, for every center \(r\in\mathcal B\), if
\[
n_{r,\lambda}
=
\#\{s\in\mathcal B\setminus\{r\}:
\lambda(r,s)=\lambda\},
\]
then
\[
\boxed{
\max_\lambda n_{r,\lambda}\le D.
}
\tag{1}
\]

All root-private, role and exact-lift restrictions only decrease these
numbers.

---

## 2. Same-code neighbor pairs are negligible

For one fixed center \(r\), the number of ordered distinct outer pairs
\[
(s,u),\qquad s,u\ne r,\quad s\ne u,
\]
with equal transition code is
\[
B_r
=
\sum_\lambda n_{r,\lambda}(n_{r,\lambda}-1).
\]

Using (1),
\[
B_r
\le
D\sum_\lambda n_{r,\lambda}
\le
DK.
\tag{2}
\]

Summing over all centers,
\[
\boxed{
B_{\rm same}
:=
\#\{(r,s,u):
\lambda(r,s)=\lambda(r,u)\}
\le
DK^2.
}
\tag{3}
\]

The total number of ordered center/outer/outer triples is
\[
K(K-1)(K-2)
=
K^3(1-o(1)).
\tag{4}
\]

Since the heavy strip has polynomial size
\[
K\ge n^{\delta-o(1)}
\]
for fixed \(\delta>0\), while
\[
D=M^{o(1)},
\]
(3)--(4) give
\[
\boxed{
B_{\rm same}=o(K^3).
}
\tag{5}
\]

Therefore
\[
\boxed{
(1-o(1))K^3
}
\tag{6}
\]
ordered triples already have the genuine **cross-code** condition
\[
\lambda(r,s)\ne\lambda(r,u).
\]

---

## 3. Opposite-port splitting preserves \(\Omega(K^3)\) cross-code walks

For every center \(r\), independently assign every outer leaf to port 1 or
2 as in the integrator bridge.

A cross-code ordered pair \((s,u)\) is retained in opposite ports with
probability \(1/4\).

By (6),
\[
\mathbf E\,|\mathscr W_{\rm cross}|
\ge
\frac14(1-o(1))K^3.
\]

Hence some deterministic port assignment satisfies
\[
\boxed{
|\mathscr W_{\rm cross}|
\gg
K^3.
}
\tag{7}
\]

Every retained walk is the original physical C02 two-port walk and keeps its
complete exact cross-code decoration.

---

## 4. Cross-code also survives common-boundary amplification

The stronger point is that the \(\Omega(K^4)\) common-boundary reservoir can
also be retained.

Fix an ordered outer pair
\[
(s,u),\qquad s\ne u.
\]

Let
\[
b_{s,u}
=
\#\{r\in\mathcal B\setminus\{s,u\}:
\lambda(r,s)=\lambda(r,u)\}
\tag{8}
\]
be the number of bad centers for this outer pair, and put
\[
g_{s,u}
=
K-2-b_{s,u}.
\tag{9}
\]

Summing (8) over ordered outer pairs is exactly the same-code triple count:
\[
\sum_{s\ne u}b_{s,u}
=
B_{\rm same}
\le
DK^2.
\tag{10}
\]

Hence
\[
\sum_{s\ne u}g_{s,u}
=
K(K-1)(K-2)-B_{\rm same}
=
(1-o(1))K^3.
\tag{11}
\]

For fixed \((s,u)\), every good center \(r\) produces one predetermined
ordered graph boundary
\[
\beta_r(s,u).
\]

As in the integrator bridge, because the left boundary root lies in \(s\)
and the right boundary root lies in \(u\), there are at most \(16\) possible
boundary values.

Let \(n_\beta^{s,u}\) be the number of **good** centers with boundary
\(\beta\). Then
\[
\sum_\beta n_\beta^{s,u}=g_{s,u}
\]
and
\[
\sum_\beta
n_\beta^{s,u}(n_\beta^{s,u}-1)
\ge
\frac{g_{s,u}^2}{16}-g_{s,u}.
\tag{12}
\]

Now sum over all ordered \((s,u)\).

Cauchy and (11) give
\[
\sum_{s\ne u}g_{s,u}^2
\ge
\frac{
\left(\sum_{s\ne u}g_{s,u}\right)^2
}{
K(K-1)
}
\ge
(1-o(1))K^4.
\tag{13}
\]

Therefore the number of ordered pairs of distinct good centers
\[
(r,r')
\]
which

- use the same outer pair \((s,u)\);
- have the same ordered physical boundary;
- satisfy cross-code on both walks

is
\[
\boxed{
\gg K^4.
}
\tag{14}
\]

The lower-order
\[
\sum g_{s,u}=O(K^3)
\]
term in (12) is negligible.

---

## 5. Freeze one port assignment without losing the four-word reservoir

For a fixed common-boundary quadruple
\[
(s,u,r,r')
\]
counted by (14), both centers must orient
\[
s\mapsto\text{port 1},
\qquad
u\mapsto\text{port 2}.
\]

The two center assignments are independent, so this occurs with probability
\[
1/16.
\]

Thus the expected number of retained cross-code common-boundary words is
\[
\gg K^4.
\]

Freeze one deterministic assignment attaining the expectation:
\[
\boxed{
\Theta_{\mathcal B,{\rm cross}}
\gg
K^4.
}
\tag{15}
\]

Every counted word is still clean because the parent book is globally
root-private.

---

## 6. Exact reciprocal-row weight is unchanged

Dyadically refine the q-row populations of the book:
\[
N_{g(R)}\asymp G.
\]

As in \`279e40fc\`, one walk has exact physical weight
\[
\omega(W)
\asymp
G^{-4},
\]
and one common-boundary pair has weight
\[
\asymp
G^{-8}.
\]

The cross-code deletion and port split are support restrictions only.
Therefore (15) becomes
\[
\boxed{
\Theta_{\mathcal B,{\rm cross}}^{\rm wt}
\gg
K^4G^{-8}n^{-o(1)}.
}
\tag{16}
\]

This is the same scale as the unrestricted CRT reservoir.

---

## 7. Consequence for existing C08 machinery

The C08 cross-boundary coherence theorem
\[
E_{\rm C08}
\ll
M^{o(1)}K_tP^3
\]
was proved on the genuine **cross-code** two-port carrier.

Checkpoint (15)--(16) shows that the new CRT heavy-strip reservoir can be
placed on that exact carrier without a fixed-power loss.

Therefore any incompatibility between the two routes is no longer a
cross-code/provenance issue.

The remaining quantitative question is only whether the existing
\(K_tP^3\) upper is strict enough on this complete-book scale, or whether the
new root-private complete-book geometry yields a stronger half-label /
relative-label collision bound.

A direct substitution of the complete-book scales is not claimed to close
the scalar problem here.

---

## 8. Successor

Use the strengthened reservoir with all of the following simultaneously:

- fixed exact nonzero q-native level;
- global root privacy;
- exact C02 cross-code on both walks;
- common physical boundary;
- original reciprocal-row weights.

The next target is a **complete-book improvement** over the general
\(K_tP^3\) HBL bound.

The extra information unavailable in the generic C08 carrier is:

1. every outer pair \((s,u)\) has only \(16\) possible boundaries as the
   center varies;
2. every boundary root identifies its unique book leaf because the book is
   root-private;
3. the underlying record graph on the book is complete.

Any strict relative-label collision saving should use these facts explicitly.
Another generic cross-code placement theorem is unnecessary.
