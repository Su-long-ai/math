# Real primitive affine average for arbitrary true cubic inputs

**The unrestricted undilated eighth moment remains OPEN.** This complements the exact [adversarial shifted-residue estimate](support-native-cubic-palette-glue-and-rank-two-obstruction.md) with a genuine two-parameter real integer calculation. It averages actual affine transformations of the raw alphabet, not independent score replacements and not the untransformed original moment.

Fix any nonempty \(A\subset[-M,M]\cap\mathbb Z\) with \(|A|=n\) and \(F(z)=z^3+\kappa z\), \(\kappa\) fixed integral (pure permitted). For \(D\ge2\), let
\[
 \mathcal P_D=\{(X,Y)\in\mathbb Z^2: |X|,|Y|\le D,\ 
                                Y\ne0,\ \gcd(X,Y)=1\}.
\]
Let \(T(X,Y)\) be the original integer eighth moment of the actual scores \(F(X+Yx)\), \(x\in A\). With \(L=(MD)^{o(1)}\),
\[
 \boxed{\displaystyle
     \sum_{(X,Y)\in\mathcal P_D}T(X,Y)
         \ll L\bigl(|\mathcal P_D|\,n^4+n^8+D n^6\bigr).}              \tag{1}
\]
When \(\kappa=0\) the final \(Dn^6\) term can be omitted. As \(|\mathcal P_D|\asymp D^2\), a radius \(D\gg n^{3/2}\) supplies an average \(Ln^5\) (and therefore such an actual transformed alphabet), without any raw small-doubling, score-box or shifted-cell assumption. Inhomogeneous tail estimates for the original fixed affine parameter are not implied.

For a real ordered raw octet, write \(S_j\) for its signed \(j\)-th power sum, with four plus and four minus signs. The true score equation at a parameter pair is equivalent, after dividing by \(Y\ne0\), to
\[
                     3S_1 X^2+3S_2XY+S_3Y^2=-\kappa S_1.             \tag{2}
\]
If \(S_1=S_2=S_3=0\) it is permanent. The total number of permanent tuples is \(O_L(n^4)\) by the sparse degree-three Vinogradov estimate, e.g. [Kerr--Mohammadi, Lemma 9](https://arxiv.org/pdf/1803.10373) (the weighted cubic mean value theorem, after a fixed shift; the lower moments are also exact zero). This prices the first term in (1).

If \(\kappa=0\), any nonpermanent equation (2) is a nonzero homogeneous binary quadratic, and has at most two projective rational directions. Each such direction contains at most two primitive signed pairs in the full square. If \(S_1=0\), the same conclusion applies for arbitrary \(\kappa\) (if \(S_2=0,\ S_3\ne0\) there is no solution with \(Y\ne0\)). Thus primality/primitive normalization is genuinely used: arbitrary integer multiples of one homogeneous direction would add a spurious factor \(D\).

For the remaining nonpure case \(S_1\ne0\), put \(\Delta_0=4S_1S_3-3S_2^2\). Complete the square:
\[
     (6S_1X+3S_2Y)^2+3\Delta_0Y^2=-12\kappa S_1^2 .
\]
If \(\Delta_0\ne0\), this is a fixed nonzero quadratic norm with polynomial-height coefficients and actual polynomial-height parameters. It has \(O(L)\) solutions uniformly, by factoring in the split case; otherwise principal ideals divide the fixed rational norm and possible generators of one ideal have logarithmic unit powers in a fixed-degree box. Uniformity for the changing quadratic fields follows from a uniform positive separation of bounded-degree unit logarithms modulo torsion. The first transformed coordinate determines \(X\) when \(S_1\ne0\). This and the primitive projective cases cost \(O_L(n^8)\).

For the remaining \(\Delta_0=0\) with \(\kappa S_1\ne0\), the equation is at most two affine lines, hence has \(O(D)\) parameter pairs even without primitiveness. The key is that there are only \(O_L(n^6)\) true octets with \(\Delta_0=0\) in the first place. Fix an opposite-signed pair \((x,y)\) and denote by \(A_1,B_1,C_1\) the other six signed moments. Write \(j=x-y,\ Z=x+y\); then the exact equation is
\[
 \Delta_0=
 3 A_1 j Z^2-6 B_1 jZ
 +(4A_1C_1-3B_1^2)+4C_1j+A_1j^3+j^4=0.
\]
When the constant term \(4A_1C_1-3B_1^2\ne0\), the nonzero true gap \(j\) divides it and has only \(O(L)\) possibilities. The midpoint is given by a nonconstant quadratic or linear equation: if \(A_1=0\) then \(B_1\ne0\). There are at most two choices per gap. When that constant term vanishes, the six truly fixed roots are on a quartic relation which has at most four choices for one root given the other five. Indeed the leading coefficient in a variable with an occurrence sign \(\varepsilon=\pm1\) in \(4A_1C_1-3B_1^2\) is \(4\varepsilon^2-3\varepsilon^2=1\), unaffected by the other slots. For any such six roots, fix one of the last pair and apply the same quartic fact for the last root in \(\Delta_0=0\), at cost \(O(n)\). Thus this entire subpopulation accounts for \(O(n^6)\) octets, including \(j=0\). No properness or nonsubsums assumptions are needed. This proves the last term of (1).

Equation (2) also recovers the deterministic [horizontal condition](support-native-cubic-palette-glue-and-rank-two-obstruction.md#4-real-affine-arithmetic-can-instead-force-the-ordinary-horizontal-relation) \((3X^2+\kappa)S_1\equiv0\bmod Y\) on particular wide-step raw APs. Neither that deterministic branch nor the primitive affine average proves that a real rank-two score-box excess supplies another affine transformation of the **same true population** with similarly high mass. Reusing the counting average as if the original fixed parameter were generic would be unjustified.
