# Equal true secant cofactors are an absolute sixth-scale deletion

For a fixed integral cubic, take two actual triples with equal
scalar score and nonzero matched differences. Attach the single
true third secant ratio \(r\) and the three real cofactor labels
\(K_1,K_2,K_3\) obtained by changing which genuine pair is last in
the [adaptive secant formula](adaptive-exact-secants-and-absolute-sixth-cut.md#4-a-second-adaptive-selector-without-predicting-the-third-ratio).
Then the entire sector with \(K_i=K_j\) for **any** two places has
only
\[
                         O_{f,\eta}(M^\eta n^3)
\]
ordered genuine six-root collisions. This is global, with no
supplied numerical forecast and no prime sum. It includes
positive and mixed signed triples of arbitrary sparsity. On an
arbitrary moving depressed coefficient \(k\) the proof has an
explicit extra factor \(1+\sqrt{|k|}\); for an affine
normalization of a fixed original cubic the labels are invariant
and the bound is still absolute in the original \(n,M\) units.

## 1. The joint identity and the true two-value alternative

Use \(f(x)=x^3+kx\) in depressed integral units, and
\(U_i=Q_i-P_i\ne0\). With \(F(P)=F(Q)\), write
\[
 \begin{split}
 D_i &=3P_i^2+3P_iU_i+U_i^2+k,\\
 G_i &=f(Q_i)-f(P_i)=U_iD_i,\\
 A_i &= U_i^3,\qquad B_i=3P_iU_i^2,\qquad
 K_i=\frac{B_i+(1+r)A_i}{G_i}.
 \end{split}
\]
We may assume all \(G_i\ne0\). Indeed if \(P_i\ne Q_i\) but
\(G_i=0\), the genuine fixed definite norm
\(P_i^2+P_iQ_i+Q_i^2=-k\) has only \(M^{o(1)}\) possible
ordered pairs; the remaining scalar two-plus-two count is
\(O(M^\eta n^2)\) by nonzero binary divisor bounds and the
possible zero-score pairs. If \(U_i=0\), use the same argument
with \(n\) choices of the common root value. These pay the
exceptional branches at the asserted sixth scale.
With nonzero differences, \(\sum A_i\ne0\) by Fermat for
exponent three, so \(r\) is finite and is given by
\(\sum B_i=-(1+r)\sum A_i\). As a result
\[
                \sum_i G_i=0,\qquad \sum_i G_i K_i=0 .
\]
If two \(K_i\)'s are equal, subtract that common number times
the first identity from the second: since the other \(G_i\)
is nonzero, all three \(K_i\)'s must equal one value \(K\).
This is a relation of actual rational numbers, not of residues.

## 2. A real near-collinearity forced by constant \(K\)

If \(K=0\), the three ratios \(z_i=P_i/U_i\) are identical,
by the three nonzero numerator equations.
For \(K\ne0\), rewrite the genuine cofactor equality as
\[
  3K z_i^2+(3K-3)z_i+K-1-r=-Kk/U_i^2 .
\]
Put \(\lambda=(K-1)/(2K)\). There is one real number \(\mu\)
depending only on \(K,r\) such that
\[
                 (z_i+\lambda)^2=\mu-k/(3U_i^2)
\]
for all three \(i\). Thus two of the real \(z_i+\lambda\)'s
have the same weak sign. For this pair \(i,j\),
\[
 \left|\frac{P_i}{U_i}-\frac{P_j}{U_j}\right|
 \le \sqrt{\frac{|k|}{3}\left|U_i^{-2}-U_j^{-2}\right|}
 \le \frac{\sqrt{|k|/3}}{\min(|U_i|,|U_j|)}.
 \tag{1}
\]
Use \((|a|-|b|)^2\le |a^2-b^2|\) for numbers with the same
weak sign. This deals uniformly with an arbitrarily small
discriminant of the shared quadratic. The same inequality
is valid in the \(K=0\) case with left side zero.

Choose the index \(i\) of the larger of those two actual
gap magnitudes. If necessary reverse the whole orientation
\(P,Q\), so the \(i\)-th source value obeys
\(|P_i|\ge|U_i|/2\). This is always possible by the triangle
inequality, and it does not lose the property: on reversal
\(U_i'=-U_i,\ r'=1-r,\ K_i'=-K_i\). In the \(K\ne0\) case,
\(z_i'=-z_i-1,\ \lambda'=1-\lambda\), so \(z_i'+\lambda'
=-(z_i+\lambda)\) and the two same-sign values stay so.
Using \(\min(|U_i|,|U_j|)=|U_j|\) in (1) gives
\[
                    |P_j-(P_i/U_i)U_j|
                         \le \sqrt{|k|/3}.
\]
Since \(|P_i/U_i|\ge1/2\), once \(P_i,Q_i,P_j\) are known,
the integer \(U_j\) lies in a real interval of width
\(O(\sqrt{|k|})\), giving \(O(1+\sqrt{|k|})\) possible true
\(Q_j\)'s. No long-gap assumption and no assumption
on the absolute size of \(P_j\) is needed.
After these four actual roots, complete the last genuine
opposite binary score by divisors (or the zero definite
norm if needed). The finite orientation/role choices and
the \(n^3\) exposed actual roots prove the claimed bound.

For an arbitrary fixed integral cubic pass to the fixed integral
affine depression \(x\mapsto3a x+b\) with monic depressed
score after a fixed scale and constant. The constant drops out
of the two equal triple scores. If another affine coordinate
system is used in the extremal argument, its own depressed
coordinates differ by a common nonzero scale, and \(k\) by
the square of that scale. The exact line ratio \(r\) and rational
labels \(K_i\) are unchanged because numerator and denominator
of \(K_i=U_i[3P_i+(1+r)U_i]/D_i\) both scale quadratically.
Count, therefore, in the fixed original depression if the
moving affine coefficient would otherwise lose a power.
Any genuine prime labels attach at divisor cost to the
corresponding original nonzero true gaps.

## 3. Exact scope and a conic consequence

In a genuinely supercritical six-root branch we may retain
only tuples with three distinct real \(K_i\)'s, and then
\[
       (G_1,G_2,G_3)
          =\gamma(K_2-K_3,\ K_3-K_1,\ K_1-K_2)
\]
for a nonzero rational \(\gamma\), by the two displayed
linear constraints. This is a true analog of score ratios,
for which the numerical \(K_i\)'s are not free data.

If all three points \((K_i,r)\) lie on the same **nonvertical**
conic without a vertical-line component, the conic has at
most two \(K\)-values at the common \(r\), so the whole tuple
is in the absolute deletion above. This applies without a
supplied conic equation. If a conic is supplied with a
vertical component, its exceptional ratios \(r\) fall under
the [adaptive exact-ratio bound](adaptive-exact-secants-and-absolute-sixth-cut.md)
when given on the actual three anchors. Merely allowing an
unknown vertical line makes the geometric condition vacuous.
None of these arguments proves that a high unrestricted
exact count forces cofactor equality or a supplied forecast.

[Exact regression](../experiments/equal_secant_cofactor_checks.py)
checks the polynomial relationship and the orientation
change on a real signed six-distinct secant fixture.

## 4. Quantitative separation in the positive long sector

There is a stronger real version when all six depressed values
are positive and are \(O(M)\), while the six heights and the
three genuine gap magnitudes are \(\gg M^{1-\rho}\), for small
fixed \(\rho>0\). Let \(\sigma\) be fixed with
\(0\le\sigma<1-3\rho\). At polynomial density, the exact count
in the relative small-spread sector
\[
       \max_{i,j}|K_i-K_j|
             \ll (1+|r|)\,M^{-1-5\rho+\sigma}
 \tag{2}
\]
is \(O_{f,\rho,\eta}(M^{\eta+\sigma}n^3)\).
No bound on the actual \(r\) is required.

The true \(D_i\)'s are positive on this fixed cubic tail.
Since \(\sum_iG_i=0\) and \(U_iD_i\ne0\), some \(U_i\)'s
are positive and some negative. Select an \(i\) whose
\(U_i\) has the weak sign of \(1+r\), using either sign if
\(1+r=0\). Then \(3P_i+(1+r)U_i\) has no cancellation and
\[
             |K_i|\gg (1+|r|)M^{-2\rho}
\]
by the true height and gap bounds. Thus in the spread
sector one can choose a reference \(K_*=K_i\) and all
\(K_j\)'s have this same lower size up to constants.
For \(z_j=P_j/U_j\), compare their individual quadratic
equations from §2 to the single monic polynomial
\[
    Q_*(z)=z^2+(1-K_*^{-1})z+
                          \tfrac13[1-(1+r)K_*^{-1}].
\]
All \(|z_j|\ll M^\rho\), and
\[
 \begin{split}
 |Q_*(z_j)|&\le \frac{|k|}{3U_j^2}
         + |K_j^{-1}-K_*^{-1}|
                     (|z_j|+|1+r|/3)\\
        &\ll M^{-2+2\rho}+
              \frac{M^{5\rho}}{1+|r|}
                      \max_{i,j}|K_i-K_j|
         \ll M^{-1+\sigma}.
 \end{split}
\]
Because all the actual \(P_j,Q_j\)'s are positive,
\(z_j>0\) if \(U_j>0\) and \(z_j<-1\) if \(U_j<0\).
Both intervals occur. If two points at distance at least
one both give small monic-quadratic values, its midpoint
value shows that the two real roots are separated by a
fixed constant. Each of those points and each other
\(z_j\) is then within \(O(M^{-1+\sigma})\) of one root.
The two intervals here correspond to different roots;
the two \(z_j\)'s with the same sign of \(U_j\) must be
within \(O(M^{-1+\sigma})\) of each other.

Orient these two actual chords as in §2 so the larger-gap
one has \(|P_i/U_i|\ge\tfrac12\). Differences of the
actual \(z_i\)'s keep their magnitude on full reversal.
The other true endpoint \(Q_j\), given \(P_i,Q_i,P_j\),
now lies in an interval of length \(O(M^\sigma)\).
Finish with the same opposite binary completion.
This is an actual separation in a surviving positive
long six-root branch at its true scale, not just
inequality of formal class values. It does not by itself
show that the spread **must** be in the small sector (2).
