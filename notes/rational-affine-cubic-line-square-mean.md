# A fourth-scale square mean for the entire true affine-line stratum

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and count
four-distinct ordered signed pure-cube blocks
\[
 z=(x_1,x_2,-y_1,-y_2),\qquad
 d=\sum_{i=1}^4 z_i^3\ne0 .
\]
For each level, call a block line-supported if it lies
on a rational affine line contained entirely in the
same exact cubic level. Let \(L(d)\) count those
actual blocks, counting each actual block only once.
Then
\[
                        \sum_d L(d)^2\ll_\eta M^\eta n^4.
 \tag{1}
\]
This improves the bound obtained by combining the
pointwise \(O(M^\eta n)\) line stratum with a free
total \(n^4\). It is an absolute square mean for that
stratum, including lines with varying ordinary defect.

## 1. Actual projected point-pairs determine only divisor-many lifts

Let \(\mathcal L\) be the actual rational lines of
nonzero level meeting the four-distinct signed block
set, and \(N_\ell\) the number of its actual blocks
on \(\ell\). For a chosen line use a primitive integral
direction \(v=(v_i)\). It has no zero coordinate:
the identity \(\sum v_i^3=0\) forbids only one nonzero
term, and Fermat's theorem for exponent three
forbids exactly three nonzero terms. With exactly
two nonzero terms their slopes are opposite; then
the coefficient of \(t^2\) in \(\sum (z_i+t v_i)^3\)
forces the two signed root values at those positions
to be opposite. This either makes positive roots
equal across signs or makes same-sign positive
roots opposite, both excluded. Thus \(v_i\ne0\)
for all \(i\), and some pair of its signed slopes
has the same sign.

Consider an ordered pair of distinct actual points
\(z,z'\) on such a line and project to one such same-
sign slope pair, say coordinates \(i,j\).
Fix just the four **actual** projected entries
\(z_i,z_j,z'_i,z'_j\). Let
\[
 u=\gcd(|z'_i-z_i|,|z'_j-z_j|),\qquad
 (a,b)=((z'_i-z_i)/u,(z'_j-z_j)/u).
\]
Both entries are nonzero and have the same sign.
Choose the sign of the primitive full direction so
\(z'-z=t v\) with \(t>0\); then \(t\) is an integer
by primitivity and integrality. Thus
\((v_i,v_j)=g(a,b)\) for a positive divisor \(g\mid u\),
and \(t=u/g\). There are divisor-many possible \(g\),
each fixing these two actual direction coordinates.

The remaining integer direction coordinates \(v_k,v_l\)
satisfy the nonzero sum-of-cubes equation
\[
      v_k^3+v_l^3=-v_i^3-v_j^3\ne0.
\]
Factoring by \(v_k+v_l\) gives only divisor-many
possibilities, then a genuine quadratic for the
remaining split. Negative directions do not matter:
this is a nonzero integer sum, and the quadratic
\(v_k^2-v_kv_l+v_l^2\) remains definite.

For a prescribed full direction and projected first
point, the coefficients of \(t^2,t\) in the score
identity require the other two signed root positions
\(X=z_k,Y=z_l\) to satisfy
\[
             r^2 X+s^2 Y=K,\qquad r X^2+s Y^2=Q ,
             \quad r=v_k,\ s=v_l ,
\]
where \(K,Q\) are known integers. Substitute the first
equation into the second; the resulting quadratic
coefficient in \(X\) is
\(r(r^3+s^3)/s^3\ne0\). Equivalently the cleared
quadratic identity is
\[
 s^4(rX^2+sY^2)
     =sr(r^3+s^3)X^2-2sKr^2X+sK^2 .
\]
So there are at most two possible full first points
and then the full second point is determined by \(t\).
Any two distinct full points determine the line.
All actual heights used for divisor bounds are
polynomial in \(M\).

There are at most \(n^4\) ordered projected pairs for
each of the finitely many signed coordinate choices.
Therefore
\[
        \sum_{\ell\in\mathcal L}N_\ell(N_\ell-1)
                                   \ll_\eta M^\eta n^4 .
 \tag{2}
\]
The same projection also gives a rich-line saving: for
a full line with \(N_\ell\ge K_0\ge2\), its selected
projection line contains at least \(K_0\) points of the
corresponding signed copy of \(A\times A\). By
[Szemerédi–Trotter](https://trotter.math.gatech.edu/papers/38.pdf),
the number of projected lines with at least \(j\) points
is \(O(n^4/j^3+n^2/j)\). On any selected projection
both coordinate slopes are nonzero, so it has at most
\(n\) points. Dyadic summation of their squared
populations gives \(O(n^4/K_0+n^3)=O(n^4/K_0)\)
for \(K_0\le n\). Applying the same divisor lift bound
per projected pair yields
\[
    \sum_{\ell:\,N_\ell\ge K_0}N_\ell^2
                             \ll_\eta M^\eta n^4/K_0 .
\]

## 2. The square mean and exact CRT transfer

The [uniform rational-line classification](affine-line-cubic-fibre-cut.md#4-pointwise-meta-n-for-the-entire-pure-cube-line-stratum-at-nonzero-level)
bounds the number of these actual lines at a fixed
nonzero pure-cube level by \(O(M^\eta)\), including
rational lines with only one actual nondegenerate point,
as verified in its one-point supplement. In particular
\(\sum_\ell N_\ell\ll M^\eta n^4\): assign every
incidence to its actual block and exact level.
Together with (2) and Cauchy on lines at each fixed
actual \(d\), this gives
\[
 \sum_d L(d)^2
      \le\sum_d \left(\sum_{\ell:\,d(\ell)=d}N_\ell\right)^2
      \ll M^\eta\sum_\ell N_\ell^2
      \ll M^\eta n^4 ,
\]
after shrinking intermediate divisor exponents. This
step is the only use of the uniform line cap at one
level. The actual two-point projection argument is
independent of it.

For arbitrary outer true blocks let \(R_4(d)\) be their
full signed score profile, so \(\sum R_4(d)^2=T\).
A mark with either actual block supported on such a
line has mixed bound \(O(M^\eta n^2\sqrt T)\) by (1),
up to a constant for reversing the roles. A fixed
number of genuine prime labels from nonzero gaps, or
divisor-many such labels, changes only the \(M^\eta\)
factor. Thus in the balanced [true CRT path](target-scale-mixed-crt-path.md)
one may remove the line-supported branch from both
sides without losing the forced mass
\(T/(P_0\log^2 n)\). On the
[independent outer stride](mixed-crt-path-with-independent-stride.md)
use the stricter comparison \(P_1R_0 n^2=o(\sqrt T)\)
up to subpowers. On the [coherent third stride](coherent-third-modulus-crt-path.md)
the comparison is \(P_1R_0^2n^2=o(\sqrt T)\).
Both hold in their respective original **balanced**
ranges, since \(P_0=n^{1/2+\delta/8}\) and
\(T\ge n^{5+\delta}\). In asymmetric ranges the
comparison needs to be checked separately.

The [two-path exact level lower](popular-exact-levels-of-mixed-crt-paths.md)
also survives deletion of all line-supported blocks
in its exact path profile: the deleted \(\ell^2\) norm
is \(O(M^\eta n^2)\) by (1) and the divisor label cap,
whereas the extracted \(\ell^2\) norm is at least
\(\sqrt T/(P_0\log^2 n)\).
The [genuine open fixed-label line witness](open-coherent-crt-fixed-label-obstruction.md)
is therefore a pointwise obstruction only and can
be dropped from the fifth-scale forced line-free
family. Neither conclusion bounds the remaining
line-free exact scalar paths.

The two-point projection proof also works for a
depressed fixed cubic \(z^3+kz\): only the known
right side of the linear-coefficient equation changes
once \(v\) is given. Applying (1) then requires a
uniform fixed-level count of the corresponding actual
lines. The cited classification gives that for its
stated constant-ordinary subfamily, not for every
line with variable ordinary defect under general
cubic coefficients.

The [exact projected-pair check](../experiments/affine_line_projection_lift_checks.py)
reconstructs genuine positive cube lines from signed actual
projected points, and the cleared quadratic identity compiles
in [Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).
The analytic square mean uses the separate fixed-level line
classification and is not claimed formalized.
