# One-radix hereditary cubic gluing by three remaining roots, not by a modular sixth estimate

**The unrestricted eighth moment is open.** This is a direct weighted comparison on true roots split into actual physical radix windows. It is independent of the palette \(\ell^2\to L^6\) gluing in [50d496c0](https://github.com/Su-long-ai/math/blob/50d496c0/checkpoints/original-cubic-eighth-palette-gluing-and-raw-shifts.md): no triple-sum estimate on the residue palette is used. Instead, given one entire outer octet and a choice of two genuinely occurring carries, the last three same-sign digit roots have uniformly bounded true fibres. A whole height-\(M\) alphabet need not admit such a radix decomposition with small carry costs.

## 1. Set-up and the sharp weighted reducing inequality

Use the fixed depressed integral chart \(f(u)=u^3+\kappa u\), which is obtained from a general fixed integral cubic by the usual affine input change and fixed integer scale/constant on the score. The input stays an actual set of lattice points in that chart. Take a fixed integer \(Q\ge2\), a set \(R\subset[1,R_0]\cap\mathbb Z\) of distinct representatives modulo \(Q\) with \(3r^2+\kappa\ne0\), and genuine digit sets
\[
       A=\{r+Qy:r\in R,\ y\in Y_r\},\qquad
       Y_r\subset [t_r-H_r,t_r+H_r]\cap\mathbb Z .
\]
There is no assumption that the sets \(Y_r\) are full intervals, that the different centres \(t_r\) align, or that the individual genuine leaves already obey a moment estimate. If a leaf is presented as a union of overlapping sets, use its actual union and count each true root only once. The representation by \(r,y\) is unique. Complex root weights are arbitrary; put
\[
        v_r=\left(\sum_{y\in Y_r}|w_{r,y}|^{8/5}\right)^{5/8}.
\]
Let \(C_1=1+O((R_0^2+|\kappa|)H/Q)\), \(C_2=1+O(R_0(H^2+U H)/Q)\), where \(H=\max H_r,\ U=\max|t_r|\). The implied constants may be taken absolute. On the right below the finite-group moment uses the genuine score \(f(r)\bmod Q\) and uniform Haar:
\[
  \boxed{\quad
     \int_{\mathbb T}\left|\sum_{r,y}w_{r,y}e(f(r+Qy)\theta)\right|^8d\theta
      \ \le\ 6 C_1 C_2
        \frac1Q\sum_{j\bmod Q}\left|\sum_r v_r e_Q(j f(r))\right|^8 .
          \quad}                                                       \tag{1}
\]
If \(Q>8\max_{r\in R}|f(r)|\) (or more generally exceeds the range of relevant eight-term outer defects), the finite-group moment on the right is the true integer outer moment \(T(R,v)\). If both displayed carry spans are shorter than \(Q\), each carry choice is unique. This compares directly with a weighted **eighth** estimate on the outer residue alphabet, not a stronger \(\ell^2\to L^6\) estimate on its modular labels.

To prove (1) it suffices by Fourier positivity to take absolute weights on the left. For one fixed outer ordered \(r\)-octet and its true \(\pm\) signs, expand the exact equality as
\[
  E_0+Q E_1+Q^2 E_2+Q^3 E_3=0,
 \quad
 \begin{cases}
 E_0=\sum_i\epsilon_i f(r_i),\\
 E_1=\sum_i\epsilon_i (3r_i^2+\kappa)y_i,\\
 E_2=3\sum_i\epsilon_i r_i y_i^2,\\
 E_3=\sum_i\epsilon_i y_i^3.
 \end{cases}
\]
Necessarily \(Q\mid E_0\), so \(b_0=E_0/Q\) is fixed by the outer tuple. Now
\[
                b_1=(E_1+b_0)/Q,\qquad b_2=(E_2+b_1)/Q,\qquad E_3=-b_2
\]
are true integer carries. The **range lengths**, not the absolute values, of \(E_1,E_2\) as the physical digits move in their windows are \(O((R_0^2+|\kappa|)H)\) and \(O(R_0(H^2+U H))\). Thus there are at most \(C_1\) first carry values and, for each, at most \(C_2\) second values. The baselines may themselves be large. Fixing those two carries fixes \(E_1,E_2,E_3\) exactly.

## 2. Uniform fibre after any five slots with a same-sign remainder

For each of the eight five-slot projections obtained by keeping one complete shore and any one slot of the other, the three unknown \(y_i\)'s all have the same sign **in the equality** (the values \(y_i\) can have either ordinary sign). Subtract the known coordinate contributions. The three homogeneous equations at infinity of the remaining affine linear, quadratic and cubic equations are
\[
            \sum_{i=1}^3 \ell_i y_i=0,\qquad
            \sum_{i=1}^3 r_i y_i^2=0,\qquad
            \sum_{i=1}^3 y_i^3=0,\qquad \ell_i=3r_i^2+\kappa .
\]
If the three derivatives have the same sign, make the linear form positive by a common sign, and choose \(\ell_3\) maximal after that change, so on the projective line from the first equation
\(y_3=-a y_1-b y_2\) with \(0<a,b\le1\). The restricted quadratic is positive definite over the reals and has all three coefficients positive. Its two complex directional roots are conjugate. If either were a root of the real cubic, both would be; the restricted cubic would be the restricted quadratic times a real linear form. Its \(y_1^3,y_2^3\) coefficients are \(1-a^3,1-b^3\ge0\), forcing both coefficients of the linear form to be nonnegative. But the actual \(y_1^2y_2\) coefficient of the cubic is \(-3a^2b<0\). This is impossible. Hence there is no projective point at infinity. The affine solution set is finite and has at most \(1\cdot2\cdot3=6\) points by Bézout. This proof has no comparability premise on the three positive \(r_i\)'s and includes every finite target right side, not just generic ones.


**Mixed derivative signs.** The preceding argument at infinity cannot simply be quoted in this case: at \(\kappa=-15\), \(r=(3,3,1)\), the homogeneous cubic can share the isotropic directions. The affine fibre is nevertheless at most six. The positive definite quadratic \(Q_2=\sum r_i y_i^2\), on the affine plane \(\ell\cdot y=L_0\), has real centre \(y^0_i=\alpha\ell_i/r_i\). Its level with the prescribed quadratic value is empty, a singleton, or a positive-radius ellipse. Only the last case needs an argument. If the cubic were constant on that entire ellipse, the even part about its centre would force the homogeneous restriction \(\sum_i y^0_i z_i^2\) on \(\ell\cdot z=0\) to be proportional to \(Q_2(z)\). For all three \(\ell_i\ne0\), eliminate \(z_3\); comparison of the \(z_1z_2\) coefficient, then both diagonal coefficients, shows \(y_i^0/r_i\) is constant for all three \(i\). If \(\alpha\ne0\) and \(\kappa\ne0\), the values \(\ell_i/r_i^2=3+\kappa/r_i^2\) then force the three positive \(r_i\) to agree; that returns to the same-sign case. If \(\alpha=0\), the cubic is odd about this centre; constancy on the ellipse would force its homogeneous restriction to be zero on the whole plane, impossible since the mixed cubic coefficients after eliminating \(z_3\) are nonzero. The pure case already has positive derivatives. If some \(\ell_i=0\) but not all, the line in the \(i\)-th direction is in the centred plane and \(y_i^0=0\). The two antipodal ellipse points in that direction have different cubic values. Thus constancy on the ellipse is always impossible whenever \(r_i>0\) and \(\ell\ne0\). A nondegenerate projective conic for a positive-radius ellipse is geometrically irreducible, so ordinary conic–cubic Bézout again bounds the affine fibre by six, regardless of intersection at infinity.

For the weighted count inside a fixed outer octet and carry pair, each physical slot belongs to five of the eight chosen projections. Over the genuine solution set apply eight-factor Hölder using, for projection \(J\), the factor \(\prod_{i\in J}|w_{r_i,y_i}|^{8/5}\) with power \(1/8\). The geometric product is exactly the eight original weights. Each projected tuple has at most six solutions; after summing all physical five-slot choices, the Hölder bound is therefore \(6\prod_i v_{r_i}\). Summing carries and outer tuples proves (1), with no assumption of independence among target roots or repeated labels. In particular
\[
             \sum_r v_r^{8/5}=\sum_{x\in A}|w_x|^{8/5}.
\]
If the weighted outer eighth estimate is known, it is inherited up to \(6C_1C_2\). A uniform unweighted estimate on *every outer subset* also suffices with a logarithmic loss by dyadic level decomposition (truncate a unit \(\ell^{8/5}\)-vector below \(|R|^{-1}\); its \(\ell^1\) tail is at most one). Knowing only the unweighted moment of the entire \(R\) suffices when all \(v_r\) are equal, but not for arbitrary weights. At compatible recursively split true residue levels the comparison composes because the \(\ell^{8/5}\) mass is preserved exactly. No analogous assertion is made for a cover by unrelated moduli without a true common-radix description.

Positive and negative representatives can be split (use the odd reflection for the negative class) and the actual \(L^8\) norms added. A single positive derivative-zero residue of a nonpure cubic can also be set aside and its true leaf norm added if known independently. A zero slope \(3r^2+\kappa=0\) on an entire remaining triple kills the first equation; formula (1) is not claimed across that case for free. In particular the pure residue class \(r=0\) can be an arbitrarily hard scaled cubic alphabet.


**The actual conditional carries can replace a uniform window bound.** Fix a compatible ordered residue octet and one of the eight projections \(J\). For a genuine five-prefix \(\mathbf y_J\), let \(D_J(\mathbf y_J)\) be the number of different carry pairs from its actual completions in that outer tuple (zero if none). Give each of the five physical slots the independent probability proportional to \(|w_{r,y}|^{8/5}\) on its genuine leaf. The same proof bounds the contribution of this outer tuple by
\[
                       6\left(\prod_i v_{r_i}\right)
                        \left(\prod_{J}\mathbb E_{\mathbf y_J}D_J\right)^{1/8};
\]
zero-mass leaves have zero contribution. Indeed the inequality before each projection's Hölder factor is an exact sum over these prefix weights with fibre bound \(6D_J(\mathbf y_J)\). This can be summed against the genuine outer weighted eighth relation mass. In particular, if that outer mass is already cheap but the original moment has excess, the excess requires a large **weighted actual** geometric carry mean somewhere, not merely a large worst-case geometric window. This gives a physical low-coordinate diagnostic even when there is no one small uniform interval containing every completion; it does not prove the existence of a good radix.

## 3. True disjoint windows and scalar collisions without a whole-alphabet raw-doubling bound

For a concrete polynomial-height family, set \(R=[k,2k-1]\), \(k\) a multiple of \(14\), large for fixed \(\kappa\). On the \(h\)-th block of fourteen consecutive residues, give position \(j\in[0,13]\) its own genuine interval \(Y_r=t_{h,j}+[1,s]\), where
\[
          t_{h,j}=100s(k^2h+h^2)+10sj .
\]
Choose \(Q\) a sufficiently large integer multiple of \(k^4s^2\). The outer equation is exact, and each carry has at most one choice because the spans in (1) are \(O(k^2s)\) and \(O(k^4s^2)\), with constants checked by increasing that one fixed multiple. All \(v_r=s^{5/8}\). The actual outer interval has \(T(R)\le L k^5\) by the [raw projection upper](https://github.com/Su-long-ai/math/blob/2cc7e46252b75c1a573b149cd911c4b9506e5fd0/checkpoints/original-cubic-eighth-raw-projection-slices.md), hence (1) gives \(T(A)\le L(ks)^5\). This use of the outer interval is unweighted.

There are genuine all-distinct cross-window scalar equalities. The two groups of positions \((0,6,7,13)\) and \((1,3,10,12)\) have equal first, second and third moments. At each common internal offset \(i\in[1,s]\) the actual eight roots \(r+Q(t_{h,j}+i)\) are an affine image of these eight positions, even though their digit windows are disjoint within the block. Also \(|A-A|\gg k^2s\): take one fixed position per block, and use the distinct nonzero ordered differences of \(k^2h+h^2\), whose scaled separation exceeds twice the digit interval width. The differences of the raw residue representatives have magnitude \(<Q\); with the above separation they do not identify these actual integer difference intervals. Thus a whole-alphabet small raw-doubling certificate would not cover this example at comparable cost.

This example and (1) are at **polynomial height**, not a general assertion for the critical \(M\asymp n^2\) shell. For instance, in the balanced unshifted one-radix model with occupied digit width comparable with \(H\), requiring \(Q\gg R_0^2H\) and \(M\asymp QH\) already forces \(M\gg R_0^2 H^2\); if \(M\asymp n^2\) and \(n\le R_0(2H+1)\), such a model is close to filling its raw grid. Arbitrary long-window alphabets, genuinely large carry counts, or covers by intersections of different radices remain open. The proof isolates the actual obstruction there: both early carry widths, rather than a hypothetical loss for every cross-window scalar equality.


## 4. The zero-carry comparison can be transposed

If all four \(E_0,E_1,E_2,E_3\) vanish on every genuine equality (e.g. zero-centred bases with full absolute no carry), the other axis also supplies an exact comparison. Suppose the actual \(y\)-values are positive. Use the genuine transposed palette \(Y=\bigcup_r Y_r\) with cubic score \(y^3\) and coefficients
\[
                 u_y=\left(\sum_{r:(r,y)\ {\rm physical}} |w_{r,y}|^{8/5}\right)^{5/8}.
\]
An original octet projects to an exact cubic octet on \(Y\) by \(E_3=0\). Fixing its ordered \(y\)-octet and five physical slots leaves the equations \(E_2,E_1,E_0\) in the three unfrozen \(r\)'s, with leading linear weights \(3y_i^2\), quadratic weights \(3y_i\), and monic cubic terms. The same-sign three-variable argument gives at most six real points, uniformly including the nonpure lower term. The identical eight-projection Hölder proof yields \(T(A,w)\le6T(Y,u;x^3)\), and one may take the minimum with the first-axis estimate. This holds for any sparse physical subset of the digit rectangle, not only a product. A unique nonzero carry does not imply \(E_3=0\); the transposed conclusion must not be used without that extra identity.

## Verification

[Immutable physical regression](https://github.com/Su-long-ai/math/blob/91b5393cb26c57cbb74d335c6ac82cf71426756b/experiments/support_native_cubic_radix_weighted_five_coordinate_gluing.js), PASS in [GitHub Actions run 48571265209, job 149239620836](https://github.com/Su-long-ai/math/actions/runs/48571265209/job/149239620836). Six pure/nonpure panels enumerate 111,321–112,185 ordered genuine octets per panel, check weighted transfer and each five-coordinate fibre, and attain fibre six. Nineteen extra true full-root collisions have nonzero carries (maximum absolute carry 6,130,411), and nine eight-distinct-root octets use genuinely separate far digit windows. The arithmetic proof is uniform and not inferred from this finite check.


The [extended immutable program](https://github.com/Su-long-ai/math/blob/d14e5cf1d45262902f04636219646e0d8e40f75b/experiments/support_native_cubic_radix_weighted_five_coordinate_gluing.js) also checks the genuine mixed-derivative example and the sparse transposed inequality. [Run 48571960651, job 149242095370](https://github.com/Su-long-ai/math/actions/runs/48571960651/job/149242095370) passed all earlier checks and 66,424 further original octets with an actual mixed derivative sign. On the same zero-carry sparse family it independently verifies the weighted transposed estimate, attaining reversed fibre three.
