# C01 checkpoint 12 — full-frequency fixed-\(\delta\) scaled Gram has absolute degree across all Mellin scalings

**Status: PROVED corrected algebraic theorem.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This checkpoint repairs the remaining gap between

- the withdrawn fixed-\(\delta\) \(24^2\) product argument in
  \`notes/c01-fixed-delta-scaled-gram-bounded-degree.md\`, and
- the valid fixed-compressed-endpoint + fixed-scaling \(36\)-fibre theorem
  in \`notes/c01-shared-frequency-scaled-gram-repair.md\`.

The key extra input is to perform the **\(\gamma\)-orthogonality as well as
the shared \(r,s\)-orthogonality**.  The \(\gamma\)-sum supplies the missing
alternate pair-score equation.  After that equation is retained, the union
over **all** dual-hyperbola scalings is again an absolute-degree
correspondence at one fixed crossed row difference \(\delta\).

No scalar-eighth closure is claimed: summing the fixed-\(\delta\) bounds
over all \(\delta\)'s is still the live global coherence problem.

## 1. True row-state kernel

For one first-prime score row \(g\), write
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
e_p\!\left(-\gamma P(x)-r\phi(x)-s\phi(y)\right),
\]
with
\[
\phi(X)=3aX^2+2bX
\]
for
\[
P(X)=aX^3+bX^2+cX+d,\qquad p>3,\quad p\nmid a.
\]

The true conditional-state row factor is
\[
A_g(\gamma,r,s)
=
\frac1{N_g}
L_g(\gamma,r,s)L_g(\gamma,s,r).
\tag{1}
\]

In the dual-hyperbola Gram, compare an input state in row \(g\) with an
output state in row
\[
h=g-\delta
\tag{2}
\]
at scaling
\[
(r',s')=(\lambda r,\lambda^{-1}s),
\qquad \lambda\in\mathbf F_p^\times.
\tag{3}
\]

Take physical states
\[
e=((x,y),(x',y'))\in\mathcal R_g^2,
\]
\[
e'=((u,v),(u',v'))\in\mathcal R_h^2.
\tag{4}
\]

## 2. Shared \(r,s\)-orthogonality gives the corrected potential equations

As proved in the shared-frequency repair, summing in \(r,s\) forces
\[
\phi(x)+\phi(y')
=
\lambda\bigl(\phi(u)+\phi(v')\bigr),
\tag{5}
\]
\[
\phi(y)+\phi(x')
=
\lambda^{-1}\bigl(\phi(v)+\phi(u')\bigr).
\tag{6}
\]

Use the alternate C01/B09 pair vertices
\[
U_0=(x,y'),\qquad V_0=(y,x'),
\]
\[
U_1=(u',v),\qquad V_1=(v',u),
\tag{7}
\]
and
\[
T(a,b)=P(a)+P(b),\qquad
\Phi(a,b)=\phi(a)+\phi(b).
\]

Then (5)--(6) are exactly
\[
\boxed{
\Phi(U_0)=\lambda\Phi(V_1),
\qquad
\Phi(U_1)=\lambda\Phi(V_0).
}
\tag{8}
\]

## 3. The \(\gamma\)-sum supplies the missing pair-score equation

The genuine three-code Fourier transform carries the row phase
\[
e_p(\gamma g).
\]
Thus the \(\gamma\)-phase in
\[
e_p(\gamma g)A_g(\gamma,r,s)
\overline{e_p(\gamma h)A_h(\gamma,\lambda r,\lambda^{-1}s)}
\]
is
\[
\gamma\bigl(
g-h-P(x)-P(x')+P(u)+P(u')
\bigr).
\]

Summing over \(\gamma\in\mathbf F_p\) therefore forces
\[
g-h-P(x)-P(x')+P(u)+P(u')=0.
\tag{9}
\]

Using
\[
g=P(x)-P(y)=P(x')-P(y'),
\]
\[
h=P(u)-P(v)=P(u')-P(v'),
\]
equation (9) is
\[
\boxed{
T(U_1)=T(V_0).
}
\tag{10}
\]

But the two same-row identities already give
\[
T(U_0)=T(V_0),
\qquad
T(U_1)=T(V_1).
\tag{11}
\]
Hence the full-frequency Gram relation satisfies
\[
\boxed{
T(U_0)=T(V_0)=T(U_1)=T(V_1)=:C.
}
\tag{12}
\]

This is the extra equation absent from the withdrawn \(24^2\) argument.

## 4. Eliminate the Mellin scaling

Multiplying the two equations in (8) eliminates \(\lambda\):
\[
\boxed{
\Phi(U_1)\Phi(V_1)
=
\Phi(U_0)\Phi(V_0)
=:K.
}
\tag{13}
\]

Fix the input state \(e\), hence fix \(C,K\), and fix the output row
\(h=g-\delta\).

Write
\[
U_1=(a_1,b_1)=(u',v),
\qquad
V_1=(c_1,d_1)=(v',u).
\]

Every output state in the full-frequency scaled-Gram relation is contained
in the algebraic system
\[
P(a_1)+P(b_1)=C,
\tag{14}
\]
\[
P(c_1)+P(d_1)=C,
\tag{15}
\]
\[
P(d_1)-P(b_1)=h,
\tag{16}
\]
\[
\bigl(\phi(a_1)+\phi(b_1)\bigr)
\bigl(\phi(c_1)+\phi(d_1)\bigr)
=K.
\tag{17}
\]

The second row equality
\[
P(a_1)-P(c_1)=h
\]
follows automatically from (14)--(16).

Thus the scaling parameter has disappeared completely.

## 5. The system (14)--(17) is zero-dimensional

It remains to rule out a positive-dimensional component.

Work over the algebraic closure and suppose an irreducible curve
\(\mathcal C\) lies in (14)--(17).

Put
\[
X=P(b_1).
\]

If \(X\) is constant on \(\mathcal C\), then \(b_1\) has only finitely
many possible values.  Equations (14)--(16) then force
\(a_1,c_1,d_1\) to lie in finite cubic fibres as well, contradicting that
\(\mathcal C\) is a curve.  Hence \(X\) is nonconstant.

Take a pole of \(X\) on the smooth projective normalization of
\(\mathcal C\).  Let its pole order be \(m>0\).  From
\[
P(b_1)=X,\qquad
P(a_1)=C-X,
\]
the leading cubic terms give
\[
\operatorname{ord}_\infty a_1
=
\operatorname{ord}_\infty b_1
=-m/3.
\]
If \(\rho\) is the leading ratio \(a_1/b_1\) in the residue field at this
place, then
\[
\rho^3=-1.
\tag{18}
\]

The leading term of
\[
\Phi(U_1)=\phi(a_1)+\phi(b_1)
\]
is
\[
3a(a_1^2+b_1^2).
\]
It cannot cancel.  Cancellation would require
\[
\rho^2=-1.
\tag{19}
\]
Equations (18)--(19) imply
\[
\rho=\rho^3/\rho^2=1,
\]
and then \(\rho^2=1=-1\), impossible because \(p>3\).

Therefore
\[
\Phi(U_1)
\]
has a genuine pole of order \(2m/3\).

Similarly, from
\[
P(d_1)=X+h,\qquad
P(c_1)=C-X-h,
\]
the same argument shows
\[
\Phi(V_1)
\]
has a genuine pole of order \(2m/3\).

Hence their product has pole order
\[
4m/3>0.
\]
It cannot equal the constant \(K\) in (17), a contradiction.

Thus (14)--(17) has no positive-dimensional component.

## 6. Absolute degree

The four equations (14)--(17) have degrees
\[
3,\ 3,\ 3,\ 4.
\]
By Bézout,
\[
\boxed{
\#\{(a_1,b_1,c_1,d_1)\in\overline{\mathbf F}_p^4:
(14)\text{--}(17)\}
\le
3\cdot3\cdot3\cdot4
=
108,
}
\tag{20}
\]
counting multiplicity.

The actual scaled-Gram outputs are a subset of these solutions because
they must in addition admit a common
\(\lambda\in\mathbf F_p^\times\) satisfying (8).  Therefore
\[
\boxed{
\deg_{\rm forward}(\mathcal G_\delta)\le108.
}
\tag{21}
\]

The same argument with input and output interchanged gives
\[
\boxed{
\deg_{\rm reverse}(\mathcal G_\delta)\le108.
}
\tag{22}
\]

This is uniform in
\[
p,\ C,\ K,\ g,\ h,\ \delta
\]
on the good-prime chart.

Zero potential values cause no exception: the proof used the product
equation (17) directly and ruled out positive-dimensional components for
every \(K\), including \(K=0\).

## 7. Weighted fixed-\(\delta\) consequence

One conditional state in row \(g\) has positive base weight
\[
\omega_e=\frac1{n^2N_g}.
\tag{23}
\]
Hence
\[
\max_e\omega_e\le n^{-2},
\qquad
\sum_e\omega_e\le1.
\tag{24}
\]

For the **full-frequency** fixed-\(\delta\) Gram relation,
(21)--(22) give
\[
\boxed{
\sum_{e\mathcal G_\delta e'}
\omega_e\omega_{e'}
\le
108\,n^{-2}.
}
\tag{25}
\]

Every exact-carry restriction, endpoint-disjointness condition,
B09/A02 code restriction, or deterministic orientation split only thins
this relation.

Thus the valid fixed-\(\delta\) statement is now stronger than the
withdrawn checkpoint 04 claim in one important sense:

> it is uniform over **all** Mellin scalings \(\lambda\), but only after
> the actual \(\gamma,r,s\) Gram orthogonality has been taken.

## 8. What remains

Equation (25) does **not** justify summing over all
\[
\delta\in\mathbf F_p
\]
by absolute values:
\[
p\cdot n^{-2}\asymp1
\]
at \(p\asymp n^2\), while the normalized target still needs an additional
factor \(n^{-1+o(1)}\).

So the remaining obstruction is now even more sharply localized:

\[
\boxed{
\text{cross-}\delta\text{ coherence, not Mellin scaling and not local fibres.}
}
\tag{26}
\]

This matches independently:

- C01's row-difference square-function reduction;
- A01's conclusion that single-row dual-hyperbola restriction is already
  optimal;
- C03's rank-one positive barrier.

Any closure must keep a signed/orthogonal coordinate across the
\(\delta=g-h\) aggregation, or convert a supercritical family of many
\(\delta\)'s into a genuine multi-edge/cycle object before taking absolute
values.

## 9. Successor

The highest-value next target is the \(\delta\)-aggregate itself.

Two equivalent formulations are now available.

1. **Harmonic:** prove a cross-row large sieve for the full-frequency
   bounded-degree relations \(\mathcal G_\delta\), retaining the phase
   \(e_p(\eta\delta)\) before absolute values.

2. **Combinatorial inverse:** if the \(\delta\)-aggregate is larger than
   the target by a fixed power, extract a multi-\(\delta\) rooted or
   petal-disjoint family and feed it into the latest A05/C04 successor
   tree.

The first route should be tested first; (21) means every individual
\(\delta\) slice is already an absolute-degree matching, so any failure
must come from coherent reuse across many distinct row differences.

No global STATUS/HANDOFF file is edited.
