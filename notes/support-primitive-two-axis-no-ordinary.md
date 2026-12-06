# Two named superlinear cubic axes need not supply even one long ordinary contact

**Unrestricted cubic eighth moment OPEN.** This is a growing characteristic-zero obstruction to a deterministic shortcut from two named cubic axes to an ordinary congruence. It uses the actual critical-height integer dictionary, both signed raw masks, true exact phase, the ambient chord CRT lookup and primitive exact axes. It is not a construction of super-fifth energy; it does not rule out an excess-specific supply of separately marked ordinary primes.

Fix any \(0<\beta<1/3\). There are \(n\)-element actual positive dictionaries at \(M\asymp n^2\), and two fixed distinct primes \(p,q\asymp n^{1+\beta}\) for each dictionary, bearing \(\gg_\beta n^{(1-3\beta)/4}\) mutually raw-private ordered octets. Write the four genuine directed chord scores and ordinary gaps as \(G_i,j_i\) in the indexing \(i=1,\dots,4\). For every such octet:
* \(G_1-G_2=G_3-G_4=s\ne0,\ G_1-G_3=G_2-G_4=t\ne0,\ p\mid s,\ q\mid t,\ p\nmid t,\ q\nmid s\).
* In the full dictionary all raw and signed-cube residues are injective up to sign at each prime, the four actual scores are unique in their own ambient chord CRT classes mod \(pq\), and the four old \(p\)-score classes have \(O(1+n^2/p)\) ambient competitors.
* \(\gcd(s,t)\) is bounded by a fixed constant. Each of \(s,t\) has uniformly bounded gcd with **each** true ordinary defect \(j_1-j_2,\ j_3-j_4,\ j_1-j_3,\ j_2-j_4\). In particular neither selected prime divides any of the four defects, and this is not achieved by inserting a growing common raw scaling factor.

## 1. Exact axes and primitiveness

Use the homogeneous pure-cube identity with positive roots from
\[
 A=(u+v,u-v,12(u+v),12(u-v)),\qquad
 B=(9u+11v,9u-11v,10u+8v,10u-8v)
\]
(on \(u>20v>0\)). Both sums of cubes are \(3458u^3+10374uv^2\). Number entries from \(0\) in these two displays. Choose the actual directed chords
\[
 (A_0,B_3),\ (B_0,A_1),\ (B_1,A_2),\ (A_3,B_2).
\]
They give the exact four-score array above, with
\[
       s=-(1727u+273v)(u^2+3v^2),\qquad
       t=76v(135u^2+47v^2).
\]
The four displayed ordinary defects, in order, are
\[
       -17u-3v,\quad -5u-3v,\quad -6u+32v,\quad 6u+32v .
\]
The two homogeneous axis forms are coprime, and each of the four nonzero linear forms is coprime to each axis form, including the projective point \(v=0\). Therefore their relevant gcds at an integer primitive pair \((u,v)\) divide fixed constants. One can see this by the two polynomial-chart resultant identities: at each prime one of \(u,v\) is a unit, so the corresponding chart bounds the valuation of the gcd by that fixed nonzero resultant (clear fixed denominators first).

Take distinct primes \(p,q\asymp P=n^{1+\beta}\), both \(17\bmod2820\), in two separated proportional intervals. The prime number theorem in a fixed progression provides these for every large \(n\); all finitely many bad primes below may be excluded. The class is inert for cubing (both primes are \(2\bmod3\)), and \(135z^2+47\) has a root \(\alpha\) at \(q\): its square test is \((-705/q)=1\), as at \(17\) by quadratic reciprocity. Use the genuine lattice
\[
 \Lambda=\{(u,v)\in\mathbb Z^2:1727u+273v=0\bmod p,\quad u=\alpha v\bmod q\},
 \qquad [\mathbb Z^2:\Lambda]=pq.
\]
Every nonzero lattice vector has norm \(\gg \sqrt q\), since the positive definite integer \(135u^2+47v^2\) is a nonzero multiple of \(q\). A two-dimensional reduced basis therefore has both lengths \(O(P^{3/2})\): a shortest vector has length also \(O(\sqrt{pq})\); complete it to a lattice basis and reduce the parallel component of the second vector to at most half its length, while the perpendicular component is the covolume divided by the first length.

Choose a lattice vector in a fixed subcone \(u>40v>0\) by rounding to a nearest lattice point to a fixed interior point with \(u/v=50\) at scale a sufficiently large constant times \(P^{3/2}\). Ensure it is nonzero mod both primes by a constant perturbation: each prime has nonzero one-dimensional image of \(\Lambda\) mod that prime, and among the three directions \(b_1+a b_2,\ a=0,1,2\), at least one survives both. Among three moves along that direction at most two are excluded. Divide the resulting vector by its integer gcd; that gcd is prime to \(pq\), so the resulting primitive integer \(b\) remains in \(\Lambda\) with both native images nonzero. Since \(b\) is also primitive in \(\Lambda\), complete it to \(b,w\) of determinant \(pq\) up to sign, again reducing the parallel component of \(w\); \(|w|\ll P^{3/2}\). The affine sequence \(z_k=w+kb\) contains a consecutive interval of
\[
            H\asymp n^2/P^{3/2}=n^{1/2-3\beta/2}
\]
indices in \(u>20v>0\), \(|u|+|v|\ll n^2\): first shift \(k\) by \(O(P^{3/2}/|b|+1)\) with a sufficiently large constant to enter this cone, then take \(H\) steps. A divisor of both coordinates of \(z_k\) divides \(\det(z_k,b)=\pm pq\). At most one \(k\) per prime in this interval has zero native image because \(b\) is nonzero there and \(H<p,q\). Apart from these two indices the pair is truly primitive. The bounded gcd conclusions in the theorem now apply on the **entire growing family**, not just at a base vector before scaling.

## 2. Same old raw and chord gates on an actual padded dictionary

The first local root line is represented by \((u,v)=(-273,1727)\). Its eight literal raw values are
\[
  1454,-2000,17448,-24000,16540,-21454,11086,-16546 ,
\]
all nonzero and distinct up to sign. Among the 56 ordered chords on just these eight values, the score of each selected one is attained only by itself and its indicated first-axis mate (1 with 2, 3 with 4), as direct integer cubing checks. Ignore the fixed primes dividing any other nonzero score difference of this finite table. On the second local line no fixed nonzero rational raw linear form or the first-axis form vanishes identically over the quadratic field \(135\alpha^2+47=0\). Exclude the fixed prime divisors of their norms, in particular those of all forms needed for distinct signed raw values. Thus the \(q\) reduction separates the two first-axis mates, since \(q\nmid s\); similarly \(p\nmid t\). There are no score CRT rivals within one literal row.

On the \(H\) indices, each literal raw value is affine in \(k\) with nonzero slope mod each prime, since \(b\) lies on both lines with nonzero images and the raw coefficients on them are units. For each tuple of raw roles, each sign and prime, any given index has at most one distinct index with the matching signed raw residue. The bad pair graph between indices thus has \(O(H)\) edges. Cube-residue conditions cost no additional errors since cubing is a permutation at both primes.

To ensure the actual **full chord** lookup, add the hyperedge of at most three indices whenever a designated score at \(k\) has a rival chord made of two roots from indices \(k',k''\), modulo \(pq\). If all indices are distinct there are \(O(H^2)\) bad triples: for fixed \(k,k'\) and roles, the \(p\) score equation determines the other raw root modulo \(p\) by the cube permutation and then \(k''\) uniquely in the interval. When exactly two indices are used, the cases \(k'=k\) or \(k''=k\) likewise have \(O(H)\) bad pairs. For \(k'=k''\ne k\), the two candidate raw roles at this common index are common multiples of the same affine scalar \(k'+d_p\) at \(p\). Distinct roles have nonzero difference of their cube coefficients; equal roles give score zero and cannot equal the designated unit score. The cube permutation thus again determines at most one \(k'\) for each \(k\) and pair of roles. The all-equal case is clean by the exact two-axis calculation above. This argument can discard even some desirable exact equality lifts; that only strengthens the isolation.

Keep each index independently with probability \(\epsilon H^{-1/2}\) and delete a vertex of each surviving bad pair or triple. The expected number left is at least \(\epsilon \sqrt H-O(\epsilon^2)-O(\epsilon^3\sqrt H)\). For a sufficiently small fixed \(\epsilon>0\) this gives \(\Omega(\sqrt H)\) remaining indices. Truncate at \(O(\sqrt H)\) if necessary. Their eight-root dictionaries of distinguished observations are disjoint and all their marked score CRT cells isolate the corresponding actual directed chords in their union.

Pad to \(n\) roots in a fixed \([1,Cn^2]\) containing this actual union. Greedily disallow all raw zero or signed-alias residues of earlier roots at \(p,q\) (fraction \(O(n/p+n/q)=o(1)\)). For each already used root and each \(O(\sqrt H)\) designated actual score, disallow any new chord, in either orientation, in its score CRT cell: the cube permutation at each prime gives a unique residue mod \(pq>Cn^2\) per equation, costing \(O(n\sqrt H)=o(n^2)\) candidates. This preserves exact CRT isolation throughout the padding. If a quantitative first-bank cold cap is required, pick uniformly among the available roots at each step. For a fixed designated \(p\)-score class, each newly picked root creates at most two competing ordered chords by the \(p\) injection already maintained, with conditional probability \(O(n/p)\); the admissible integer set still has size \(\gg n^2\) and there are at most \(O(n)\) relevant residue classes. The resulting increments are dominated for exponential moments by twice a binomial with mean \(O(n^2/p)\). Chernoff and the union bound over \(O(\sqrt H)\) classes give the asserted cold cap. The original distinguished roots themselves contribute at most \(O(\sqrt H)\ll n^2/p\) competitors per class by \(p\)-injection. One may also keep a selected padding root at height \(\asymp n^2\), since the admissibility exclusions remove only \(o(n^2)\) integers. All stated restrictions are thus on one full actual dictionary at critical height.

The final number of distinguished observations is \(\sqrt H\asymp n^{(1-3\beta)/4}\). Neither a growing common scale nor an accidental modulus-only scalar equality has been used. Consequently exact primitive two-axis marks, even with the raw injection, score caps and ambient CRT hypotheses of the [actual positive two-superlinear-axis supplier](https://github.com/Su-long-ai/math/blob/main/notes/original-superlinear-two-axis-ambient-exactification.md), do not logically place an ordinary mark on either of their primes. We do not assert that every optional additional predeclared polynomial mask from that note survives. This says nothing against a theorem driven by the genuine additional positive energy, or the separate [own-ordinary-prime supplier](https://github.com/Su-long-ai/math/blob/main/notes/original-both-ordinary-marks-and-shared-cubic-axis.md).

[Exact check](../experiments/check_support_primitive_two_axis_no_ordinary.py) audits the specialization table and genuine finite private primitive observations at three pairs of inert primes, verifies all original raw/CRT lookups after padding, and checks that both prime axes miss all four ordinary defects. The critical scaling and size of the family follow from the argument, not a finite fit.
