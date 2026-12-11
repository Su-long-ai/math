# A true line-free and parabola-free wide fixed-gap Cayley family

This is a geometric obstruction to automatic small windows from a fixed gap and high raw separation alone. The whole actual fibre at the specified nonzero gap has order $n$, not $n^{1+\delta}$, and the construction has polynomial height $M\asymp n^{60}$, **not** the critical height $n^2$. It does not provide a dominant high-score dyad, an eighth-moment excess, or a counterexample to the main theorem. It is distinct from the paid affine-line example [here](support-height-separated-fixed-gap-and-far-line.md).

## 1. Exact four positive raw values at gap 16

Use the integer Chebyshev polynomials $T_j$ with $T_0=1,T_1=t,T_{j+1}=2tT_j-T_{j-1}$. Put $u=T_7(t), Z=T_8(t), V=T_{15}(t)$. The identity
\[
 u^2+Z^2+V^2-2uZV=1
\]
follows from the addition law by setting $t=(v+v^{-1})/2$ and $T_j(t)=(v^j+v^{-j})/2$. Define four actual positive integer roots for positive sufficiently large integer $t$ by
\[
 a=V-Z+1+u,\quad b=V+Z+1-u,\quad
 d_1=V-Z-1-u,\quad d_2=V+Z-1+u.
\]
They are all positive since $V$ has degree 15 and the other nonconstant terms have degrees 8 and 7. Their paired signed sums are
\[
 a-d_1=2(1+u),\quad b-d_2=2(1-u),\quad a+d_1=2(V-Z),\quad b+d_2=2(V+Z).
\]
The binary cube difference identity (or direct expansion) gives
\[
 a^3+b^3-d_1^3-d_2^3
 = 4+12u^2+12(V^2+Z^2-2uVZ)=16 .
\]
Thus $a+b-d_1-d_2=4$. In particular the physical upper pair is $(a,b)$ and the lower pair is $(d_1,d_2)$; no sign or cube-root scaling is hidden in the genuine integer level 16. Their order at large $t$ is $d_1<a<b<d_2$. Within each close pair there is a gap $\asymp t^7$; across the lower and upper clusters the gap is $\asymp t^8$.

The resulting projective curve on $X_{16}$ has degree 15. Indeed all its homogeneous parametrization entries have degree at most 15, with every leading signed raw coefficient nonzero at the single infinity parameter and no common zero because the affine projective coordinate is 1. It is birational to the parameter line: the linear combinations above recover $u,Z$, and the extension degree $[\mathbb Q(t):\mathbb Q(T_7(t),T_8(t))]$ divides both 7 and 8. Hence the parametrization's degree as a map onto its image is one.

## 2. Exclusion of all rational affine lines and rational parabolas

In signed coordinates $z=(a,b,-d_1,-d_2)$ the image lies on the hyperplane $\sum_i z_i=4T$. Its intersection with $X_{16}$ is the irreducible cubic surface $S$ in that hyperplane:
\[
                       \sum_i z_i^3=\tfrac14(\sum_i z_i)^3 .
\]
Its singular points are exactly the four projective sign vectors with three plus and one minus. Indeed the four gradient conditions read $z_i^2=\tfrac14(\sum_jz_j)^2$ and a zero total would force all coordinates zero. This also proves geometric irreducibility, because the components of a reducible projective cubic surface would intersect in a positive-dimensional singular set.

Use the Fano classification and per-line geometry in [the pure-cube height-free argument](all-parabolic-fibres-via-fano-and-quartic-height.md), at the one fixed level 16. There are only finitely many rational affine lines outside the Eckardt families; its rank bound is an absolute finite bound when the level is fixed. A rational line cannot contain a nonrational Eckardt point, as the line through that point and its conjugate is not in the threefold. All rational Eckardt points are therefore at infinity with support two: the affine ones would require a rational cube root of 16. An affine line in such a direction has signed form $(r,-r,u_0,v_0)$ after slot permutation, with $u_0^3+v_0^3=16$. This has only $(u_0,v_0)=(2,2)$ over $\mathbb Q$, by the classical no-nonconstant rational three-cubes-in-AP theorem applied after dividing by 8 (see [González-Jiménez, introduction and §2](https://matematicas.uam.es/~enrique.gonzalez.jimenez/research/papers/11_Gonzalez-Jimenez%20-%20Three%20cubes%20in%20arithmetic%20progression%20over%20quadratic%20fields.pdf)). Thus the affine line list is finite. Our degree-15 curve cannot lie in any line, and meets all of them in only finitely many parameters.

A rational parabola through a remaining actual nondegenerate point has a rational affine residual line by [the infinity argument](parabolic-residual-line-uniform-directions.md#1-height-of-the-residual-line-from-two-actual-points). For a support-two residual direction its doubled infinity point, if relevant, is $(1,1,\alpha,\beta,0)$ with $\alpha^3+\beta^3=-2$ up to slot permutation, by the same support-two calculation. Again the three-cubes theorem gives $\alpha=\beta=-1$. There is therefore only a finite list of such residual planes and conics, none containing the degree-15 curve.

For each of the finitely many support-four residual lines $L$, apply the quartic projection locus $Y_L$ of the pure-cube proof. If the generic residual conic is singular, line-free actual points lie in finitely many exceptional planes. Their sections have degree at most three and do not contain our curve. Otherwise $Y_L$ is a geometrically integral $(3,4)$ complete-intersection surface of degree 12 in $\mathbb P^4$. Its defining quartic cannot vanish identically on the irreducible degree-three surface $S$: that would give $S=Y_L$ since both are irreducible surfaces, contradicting their degrees. Thus its intersection with $S$ is a curve of degree at most 12 in the hyperplane. It cannot contain our irreducible degree-15 curve. In total only finitely many parameters lie on any of the rational lines or rational parabolas relevant to distinct-absolute-value points. This argument is about the **entire** rational exceptional families, not merely noncontainment in the particular curve.

## 3. The entire actual integer gap fibre is near-linear, in fact exact

Choose $m$ genuine parameters $t_j=t_0+Bj$ for $0\le j<m$, with $t_0=m^4$ and fixed sufficiently large positive integer stride $B$. Let $A$ be the actual $4m$ roots above. Across different parameters the main term $V$ moves by $\gg_B t_0^{14}$, far more than a within-block width $O(t_0^8)$, so every raw magnitude is distinct. For all sufficiently large $m$ every displayed point is already past the finite exceptional parameter set in §2.

For an arbitrary gap vertex in this whole alphabet, write $j_i$ for the four actual parameter indices. Each true cubic score equals the common polynomial $G(t)=T_{15}(t)^3$ of degree 45 plus $O(t_0^{38})$. In a 2-plus/2-minus score difference, Taylor at $t_0$ first forces the signed index sum to vanish: a nonzero integral first difference contributes $\gg_B t_0^{44}$, versus $O_B(t_0^{43}m^2+t_0^{38})$ for all remaining terms. Then the signed sum of squares of indices also vanishes, since any nonzero value contributes $\gg_B t_0^{43}$ versus $O_B(t_0^{42}m^3+t_0^{38})$. Thus the two parameter multisets are equal by Newton's two identities. This is an exact inference from an integer target (here 16), not an approximate rejection based on a fixed residual center.

If the two indices are distinct, each parameter contributes a nonzero chord between two roots in its own block. The positive chord magnitudes have two families. The two within-cluster chord polynomials have degree 37 and the same positive leading coefficient. The four cross-cluster chord polynomials have degree 38 and the same positive leading coefficient. These degrees and coefficient coincidences follow from the gaps above and the binary factor $x^2+xy+y^2\sim3V^2$. For each degree, all two-polynomial discrepancies at one $t$ are $O(t^{d-1})$, with fixed constants. Increasing the fixed $B$ once makes every same-family chord at a later actual parameter larger than every same-family chord at the preceding one by $\gg t_0^{d-1}$. This follows by comparing their common leading monomial across step $B$ and then absorbing the bounded lower coefficients. The two different degree families are separated by $\gg t_0^{38}$ since $t_j=t_0+O_B(m)$. Thus two chords at distinct parameters have magnitude difference greater than 16 and cannot give gap 16 with either sign. If all indices coincide, the four distinct roots must be the one full block. Of its three unordered partitions only $(a,b;d_1,d_2)$ has the required magnitude 16: the all-lower versus all-upper partition differs at order $t_0^{38}$, and the other mixed partition adds the two positive within-cluster chords of order $t_0^{37}$. Orientation is fixed by $c=+16$. Thus the entire exact gap fibre consists of the $m$ displayed vertices, or $4m$ with order within each pair.

For any two different parameters, the associated physical eight-root word is strongly proper except for $O(m)$ pairs on the whole grid, if desired. In one parameter group an identically constant sub-sum must use the same number of plus and minus slots because the four raw cube leading coefficients agree. A nonempty proper choice with that balance is a single binary difference, which cannot be constant since its two polynomial roots are distinct and of positive common leading sign. Thus a proper sub-sum is a nonzero polynomial in the independent parameters, with a bounded grid-zero count. Similarly coincidences among six pair scores cost $O(m^3)$ actual quadruple choices, by solving for an unread exact lower score and its injective parameter. The resulting roster produces $m^4-o(m^4)$ true private 16-root score-distinct configurations in this one exact bin. Its $\asymp m^2$ original octet mass is far below a putative global excess.

## 4. Width, height, and a quantitative blocking threshold

The actual lower score $\beta(t)=d_1(t)^3+d_2(t)^3$ is a fixed integer polynomial of degree 45 with derivative $\asymp t_0^{44}$ throughout our real parameter interval. Thus the entire actual score span is $\asymp m t_0^{44}$ and any absolute early interval of width $S_0$ captures at most $O(1+S_0/t_0^{44})$ columns. The new height receiver's width $D^2 R\asymp t_0^{30}R$ is much smaller than one true spacing unless $R\gtrsim t_0^{14}$. The smallest actual physical raw gap in a block is $\asymp t_0^7$; in the high-shell carry bound this gives the factor $(1+H^2/D)(1+H^3/D)^{1/3}\asymp t_0^2$ at $H\asymp t_0^7$ and $D\asymp t_0^{15}$, so that bound does not produce a fixed-power close-pair deletion on this model. The constructed roots are also far from the two-low height class: all four lie on the same high shell.

For any ordinary AP with $W$ terms and step $R$, the real index interval has size $O(\min(m,1+WR/t_0^{44}))$. Its true score congruence in the integer index $j$ splits into $L$ classes of pitch $\gg R^{1/45}$. To see this, factor the fixed-degree polynomial $\beta(t_0+Bj)-b$ at each prime. Its leading coefficient is a fixed nonzero integer independent of $t_0$. If its value has valuation at least $a$, one root is at distance of valuation at least $(a-v_p(\mathrm{lc}))/45$. Thus at most 45 root balls suffice, losing only a fixed exponent at primes dividing the leading coefficient. Actual integer points in a root ball occupy at most one residue class at that precision. CRT finishes; a period exceeding the actual score span already yields at most one hit. Optimizing in $R$ gives
\[
 \#\big(\{\beta(t_j)\}\cap (b+R[0,W))\big)
 \ll L\left[1+\left(W(m/t_0)^{44}\right)^{1/45}\right].
\]
In particular even arbitrary APs of at most $m^{177-\epsilon}$ terms capture a power-small fraction when $t_0=m^4$. This is a genuine geometric failure of a small-window inference outside the already paid line/parabola strata, with exact whole-fibre normalization. It remains a noncritical-height example at only linear fixed-gap depth; it does not exclude an early-window theorem for true fixed-power excess, especially at the critical height.

**A separate line corollary.** In the [matched support-four depressed residual-line normal form](depressed-cubic-parabolic-residual-lines.md#3-matched-support-four-directions-have-a-restricted-cube-class), if the affine line itself contains an integer point then the two constant signed pair sums $h=B^2 t$, $j=-A^2t$ are integers. Coprimality of the primitive $A,B$ gives $t\in\mathbb Z$. Thus $B^2-A^2$ is a nonzero divisor of $4d$ in its exact level identity, so both $B-A$ and $B+A$ have only a divisor-small menu. Each has at most three normal-form shifts, proving $L$ such matched lines regardless of height, also with the depressed linear term. An integral point on a parabola is not in general an integral point on its residual line; this corollary does not prune the full high residual stratum.

[Reproduction experiment](../experiments/support-cayley-wide-line-free-fixed-gap.mjs). The finite tests check raw signs, exact gaps, complete fibres and widths, not an exhaustive geometric classification by experiment.

## 5. The entire same Cayley slice is smaller at critical height

There is also a positive unconditional upper on this particular affine slice. For any four actual integer roots of height $\le M$ at signed level $16$ and signed raw sum $4$, invert the same linear map:
\[
 u=(a-d_1)/2-1,\qquad
 Z=(b+d_2-a-d_1)/4,\qquad
 V=(a+b+d_1+d_2)/4 .
\]
All three numbers are half integers: $a+d_1$ and $b+d_2$ have the same parity since $(a-d_1)+(b-d_2)=4$. They satisfy
\[
 (V-uZ)^2=(u^2-1)(Z^2-1).
\]
If either $|u|$ or $|Z|$ is strictly less than 1, the other is at most 1 and there are only finitely many half-integral triples. If one is exactly 1 in magnitude, $V=\pm Z$ or $V=\pm u$, and the actual point lies on an affine rational line. Otherwise change signs of $u,Z,V$ in a product-preserving way until $u,Z>1$. Both positive norms
\[
 \alpha=u+\sqrt{u^2-1},\qquad \beta=Z+\sqrt{Z^2-1}
\]
are then algebraic integer units of norm one, since their traces are the integers $2u,2Z$. Neither is rational: a rational integer unit of norm one would be $\pm1$. The displayed square relation forces their two real quadratic fields to agree. Their nontrivial conjugates are positive as well. In this one real quadratic field the totally positive integral norm-one units form a cyclic group; write $\alpha=\eta^r,\beta=\eta^s$ for a fundamental such unit $\eta>1$ and $r,s\ge1$. With $t=(\eta+\eta^{-1})/2$ a positive half integer greater than 1, the three coordinates, with the original bounded sign choices restored, are
\[
                T_r(t),\quad T_s(t),\quad T_{r+s}(t)\ \text{or }T_{|r-s|}(t).
\]
These families lie on the actual fixed Cayley slice for every value of their parameter. If the maximum of the three actual indices is at most two, the corresponding curve is either a line or a plane conic with a double point at infinity: the linear inverse has coordinate polynomials of degree at most two in a single parameter, with a nonconstant image. Thus an actual line-free, parabola-free point must have an index at least three. All three coordinates are $O(M)$, whereas $T_j(t)\ge t^j$ for $t\ge1$. Consequently $t\ll M^{1/3}$; every index is $O(\log M)$ because $t\ge3/2$ fixes an absolute gap of $\eta$ from 1. Enumerating the half-integer traces and the two indices gives
\[
       \#\{\text{actual line-free, parabola-free integer points in this slice}\}
                         \ll M^{1/3}(1+\log M)^2 .
\]
The same argument works at signed raw sum $2$ and signed cube level $2$, or their simultaneous negatives: use the normalized linear formulas for general Cayley scaling and the denominator divides two for these fixed constants. It does **not** assert the units are integral for arbitrary signed raw sum $C$ at level $C^3/4$; the inverse then has denominator $C$ and introduces a real $S$-unit dependence. At critical $M\asymp n^2$ this proof pays the whole line/parabola-free part of the displayed fixed slice well below linear depth. This also isolates why the wide example above cannot be turned into a critical-height obstruction just by selecting different integral points on the same Cayley section.
