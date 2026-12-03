# Integrator — two-port voltage/phase fibre: only the antipodal boundary lane can remain one-dimensional

**Status: PROVED algebraic sharpening of the two-port label-curve reduction. Scalar eighth remains OPEN.**

This supersedes the unresolved generic-exception language in
notes/integrator-two-port-voltage-phase-label-curve.md.

For one fixed source chord \(c=(x,y)\), source gap \(j=x-y\), and one
fixed crossed target boundary root \(a\), write the target chord as
\(d(v)=(a,v)\). Retain simultaneously the genuine level-weighted B04
coordinate \(\zeta(v)\) and the actual B09 quotient phase \(\nu(v)\).

The conclusions are:

1. the single-port label map
   \[
   v\mapsto(\zeta(v),\nu(v))
   \]
   is birational on the live chart except for an explicit antipodal
   boundary lane;
2. for a genuine two-port walk with neither port antipodal, fixing the
   total walk voltage and total quotient phase leaves only \(O_P(1)\)
   algebraic companion pairs;
3. therefore the \(nM^{o(1)}\) pair-state degree from C04 checkpoint 38 /
   C08 checkpoint 22 can only persist through the antipodal boundary lane
   \[
   \boxed{a=-y}.
   \]

No generic one-dimensional joint walk fibre remains.

## 1. Single-port formulas

For
\[
P_\kappa(X)=X^3+\kappa X,
\qquad
g=P_\kappa(x)-P_\kappa(y),
\]
the voltage coordinate is
\[
\zeta(v)
=
\frac{(a-v)\bigl(g-(P_\kappa(a)-P_\kappa(v))\bigr)}
{j-(a-v)}.
\tag{1}
\]

With
\[
Q(u,w)=u^2+uw+w^2+\kappa,
\]
the physical quotient phase is
\[
\nu(v)
=
\frac{
(P_\kappa(a)-P_\kappa(x))
\bigl(j^2Q(a,v)-g(a-v)\bigr)
}{
gj\bigl((a-x)Q(v,y)-(v-y)Q(a,x)\bigr)
}.
\tag{2}
\]

Both are bounded-degree rational functions of the one remaining physical
companion root \(v\).

## 2. The voltage pole-cancellation locus is exactly antipodal/repeated

Polynomial division gives
\[
\zeta(v)
=
-v^3+jv^2+(aj-j^2-\kappa)v+C
-
\frac{j\mathcal R}{v-a+j},
\]
where
\[
\mathcal R
=
3a^2j-3aj^2-g+j^3+j\kappa.
\]

Using
\[
g
=
j(3x^2-3xj+j^2+\kappa),
\qquad y=x-j,
\]
one gets the exact factorization
\[
\boxed{
\mathcal R
=
3j(a-x)(a+y).
}
\tag{3}
\]

Thus, on the nonzero-gap chart, the only ways for the finite voltage pole
to disappear are
\[
\boxed{a=x\quad\text{or}\quad a=-y.}
\tag{4}
\]

The first case is the repeated-boundary / zero crossed-score lane and is
not part of the live root-private B09 word. The only genuine survivor is
the antipodal boundary
\[
\boxed{a=-y.}
\tag{5}
\]

## 3. The single-port joint label map is birational off the same antipodal lane

Generically \(\nu(v)\) has degree \(2\). The equation
\[
\nu(w)=\nu(v)
\]
factors as
\[
(w-v)\,\mathcal L(v,w)=0,
\]
where \(\mathcal L\) is linear in \(w\) after the ordinary live factors are
removed. Hence the degree-two map \(\nu\) has one rational involution
\(w=\iota(v)\).

If
\[
\mathbf k(\zeta,\nu)
\subsetneq
\mathbf k(v),
\]
then the extension has degree \(2\) and therefore
\[
\zeta(\iota(v))\equiv\zeta(v).
\tag{6}
\]

The numerator of (6) factors into a degree-two polynomial in \(v\) times a
degree-six polynomial in \(v\).

For either factor to vanish identically, exact coefficient elimination
gives the same necessary conditions. Normalize
\[
A=\frac a j,\qquad
X=\frac x j,\qquad
K=\frac{\kappa}{j^2}.
\]
The coefficient ideal contains
\[
\boxed{
3A^2-A+K+X
}
\tag{7}
\]
and
\[
\boxed{
(A-X)(A+X-1).
}
\tag{8}
\]

Returning to physical variables,
\[
\boxed{
3a^2-aj+\kappa+xj=0,
}
\tag{9}
\]
and
\[
\boxed{
(a-x)(a+y)=0.
}
\tag{10}
\]

Hence the non-birational branch is contained in:

- \(a=x\), already non-live; or
- \(a=-y\) together with
  \[
  \boxed{\kappa+x^2+2y^2=0.}
  \tag{11}
  \]

In particular,
\[
\boxed{
a\ne x,-y
\Longrightarrow
v\mapsto(\zeta(v),\nu(v))
\text{ is birational onto its label curve.}
}
\tag{12}
\]

## 4. Two non-antipodal ports: voltage equality forces a rigid affine alignment

Take a genuine two-port walk with a common source graph root \(x\):
\[
c_1=(x,y_1),\qquad
c_2=(x,y_2),
\]
source gaps
\[
j_i=x-y_i,
\]
and crossed boundary roots \(a_1,a_2\).

Use the standard physical orientation
\[
Z=-\zeta_1(v_1)+\zeta_2(v_2),
\qquad
Q=\nu_1(v_1)^{-1}\nu_2(v_2).
\tag{13}
\]

Assume
\[
a_i\ne x,-y_i.
\tag{14}
\]

By §3, both label curves are normalized by their physical companion
coordinates. A positive-dimensional fixed-\((Z,Q)\) fibre would force
\[
\zeta_2(\phi(v))=H+\zeta_1(v)
\tag{15}
\]
for an automorphism \(\phi\) of \(\mathbf P^1\).

The pole divisors from §2 force
\[
\phi(v)=v+B.
\]
Comparison of the cubic and quadratic terms gives
\[
B=\frac{j_2-j_1}{3}
\tag{16}
\]
and
\[
\boxed{
3(a_1-a_2)=4(j_1-j_2).
}
\tag{17}
\]

Comparison of the linear terms gives, since \(j_1\ne j_2\) on a
four-distinct center,
\[
\boxed{
3a_1=2(j_1-j_2).
}
\tag{18}
\]

Thus
\[
\boxed{
a_2=-a_1,
\qquad
j_2=j_1-\frac32a_1,
\qquad
B=-\frac12a_1.
}
\tag{19}
\]

Finally the finite-pole residues of the two voltage functions must agree.
Writing
\[
a=a_1,\qquad j=j_1,
\]
this gives one explicit cubic condition
\[
\boxed{
\begin{aligned}
F_0={}&
9a^3-30a^2j+27a^2x
+36aj^2-54ajx+18ax^2\\
&-16j^3+36j^2x-24jx^2
=0.
\end{aligned}
}
\tag{20}
\]

Only on this already codimension-three voltage-symmetry locus can the
quotient phase still have a chance to remain synchronized.

## 5. The quotient phase kills the voltage-symmetry locus on the live chart

Under (19), put
\[
R(v)
=
\frac{\nu_2(v-a/2)}{\nu_1(v)}.
\]
A positive-dimensional fixed-\((Z,Q)\) fibre requires
\[
R(v)\equiv\text{constant}.
\tag{21}
\]

The exact derivative factors as
\[
R'(v)
=
\text{(nonzero rational denominator)}
\times
\mathcal P_{\rm live}
\times
\mathcal H(v),
\tag{22}
\]
where the parameter prefactor is, up to a fixed scalar,
\[
\begin{aligned}
\mathcal P_{\rm live}
={}&
a\,j\,(x-a)(x+a)(3a-2j)\\
&\cdot
Q(a,-x)\,Q(a,x)\\
&\cdot
(3x^2-3xj+j^2+\kappa)\\
&\cdot
\left(
3x^2-3xj_2+j_2^2+\kappa
\right),
\end{aligned}
\tag{23}
\]
with
\[
j_2=j-\frac32a.
\]

Every factor in (23) has a direct physical meaning:

- \(a=0\) makes the two boundary roots \(a_1,a_2\) coincide;
- \(x=a\) is a repeated boundary/center root;
- \(x=-a\) makes \(a_2=x\), again repeated;
- \(3a-2j=-2j_2\) is zero second-port gap;
- \(Q(a,x)=0\) is zero first crossed B09 score/denominator;
- \(Q(a,-x)=Q(a_2,x)=0\) is the same zero-score condition on port two;
- the last two factors are the two original nonzero source-row scores
  divided by their gaps.

Hence
\[
\boxed{
\mathcal P_{\rm live}\ne0
}
\tag{24}
\]
on the cleaned root-private nonzero-phase two-port carrier.

So (21) forces
\[
\mathcal H(v)\equiv0.
\]

Let \(H_6,H_5,H_4\) be the top three coefficients of the degree-six
polynomial \(\mathcal H\). Normalize
\[
A=\frac a j,\qquad
X=\frac x j,\qquad
K=\frac{\kappa}{j^2}.
\]

Exact elimination with the residue equation \(F_0=0\) gives
\[
\operatorname{Res}_X
\left(
F_0,\operatorname{Res}_K(H_6,H_5)
\right)
=
-6912(3A-4)(3A-2)^7P_{10}(A),
\tag{25}
\]
and
\[
\operatorname{Res}_X
\left(
F_0,\operatorname{Res}_K(H_6,H_4)
\right)
=
-82944(3A-2)^8P_{18}(A),
\tag{26}
\]
where
\[
\gcd\bigl((3A-4)P_{10}(A),P_{18}(A)\bigr)=1.
\tag{27}
\]

Therefore a common zero of
\[
F_0,H_6,H_5,H_4
\]
must satisfy
\[
\boxed{3A-2=0.}
\tag{28}
\]

But (28) is exactly
\[
3a-2j=0
\iff
j_2=0,
\]
contradicting the live second source-port gap.

Thus
\[
\boxed{
\text{the voltage-symmetry locus carries no live
positive-dimensional fixed-}(Z,Q)\text{ fibre.}
}
\tag{29}
\]

The elimination is exact over the rationals; only the finite set of small
characteristics dividing the displayed fixed constants is excluded, far
below the active first-prime scale.

## 6. Final live two-port fibre theorem

Combine §§2--5.

For a cleaned two-port common-boundary walk at one good first prime, if
neither port uses the antipodal boundary
\[
a_i=-y_i,
\]
then
\[
\boxed{
\text{fixed full centers + fixed ordered boundary + fixed }(Z,Q)
\Longrightarrow
O_P(1)
\text{ companion pairs over }\overline{\mathbf F}_p.
}
\tag{30}
\]

After critical-scale integer lifting,
\[
\boxed{
\#\{\text{physical walk completions at fixed }(Z,Q)\}
\le M^{o(1)}.
}
\tag{31}
\]

Thus the factor \(n\) in the current C04/C08 pair-state theorem is not
generic even after all genuine two-port constraints are respected.

The **only** unresolved source of a positive-dimensional walk fibre is now
the antipodal boundary lane
\[
\boxed{
a_i=-y_i
}
\tag{32}
\]
on at least one port.

For the stricter non-birational single-port sublane one also has
\[
\boxed{
\kappa+x^2+2y_i^2=0.
}
\tag{33}
\]

## 7. Global impact and successor

This is still not, by itself, the scalar eighth closure. The current
signed ledger shows that improving one local pair-state degree alone does
not supply all missing powers.

Its global value is sharper:

- the C08 same-\((\xi,\chi)\) diagonal-frequency correlation is
  subpower-fibre on the entire non-antipodal walk carrier;
- any power-scale synchronization must now concentrate on an
  **antipodal physical boundary**, not on a generic voltage/phase
  resonance.

The next task is therefore not another generic fibre theorem.

It is to bound the original reciprocal-row mass of two-port walks for which
\[
a=-y
\]
on at least one port, with the fixed exact level and endpoint-disjoint
roles retained.

Because \(y\mapsto -y\) is a matching rather than a high-codegree
relation, this branch should be attacked as a weighted antipodal matching /
row-load problem. If it is target-safe, the \(n\)-degree obstruction is
removed on the entire live joint spectral carrier.
