# A modular way to predict signed ordinary defects

This is a new, independent fixed-saving cut. It does not assume equal resultants, a common vertical divisor, or equality of the ordinary defects. It supplies one precise type of arithmetic structure usable with the [two-triangle counting rule](primitive-rectangle-packing-and-planar-cut.md#saving-from-two-predictable-triangle-ordinary-defects).

## Local prediction from three common unit square residues

Let $x_1,x_2,x_3\in[1,M]$ and $\epsilon_i\in\{1,-1\}$, with known signed cube sum $C=\sum_i\epsilon_i x_i^3$. Let $d\ge1$, $(d,30)=1$, and assume
\[
 x_1^2\equiv x_2^2\equiv x_3^2\pmod d,\qquad (x_1x_2x_3,d)=1 .
 \tag{1}
\]
For any specified $C,d$, the signed ordinary sum $s=\sum_i\epsilon_i x_i$ runs through at most $24^{\omega(d)}$ explicitly determined classes modulo $d^2$. If $d\le M^B$ for fixed $B$, the number of possible $s$ in the actual integer range is therefore
\[
 O_{B,\eta}\big(M^\eta(1+M/d^2)\big). \tag{2}
\]
No knowledge of the actual common square residue is required.

At a prime power $p^e\Vert d$, the unit square congruence gives $x_i=s_i r+p^e y_i$, where $s_i\in\{1,-1\}$ and $r$ is a fixed representative of some unit class. The integer $t=\sum_i\epsilon_i s_i$ is one of $-3,-1,1,3$, hence a unit since $p\ge7$. In particular, $r^3\equiv C/t\pmod {p^e}$, giving at most three possibilities for $r$ for each of at most eight sign patterns. In these possibilities cubing modulo $p^{2e}$ gives
\[
 C\equiv t r^3+3r^2p^e\sum_i\epsilon_i y_i
    =3r^2s-2t r^3\pmod {p^{2e}} .
\]
Because $3r^2$ is a unit, this fixes a class for $s\pmod {p^{2e}}$. The signs may change from prime to prime; CRT multiplies the number of choices and proves (2). Where $C$ is a nonunit there are no solutions. The exclusion of $2,3,5$ is convenient, and the note makes no claim about arbitrary high powers of $2,3$.

## Concrete conditions on a single marked triangle, two triangles, and an eight-point collision

**One triangle.** Choose the three positive-sign roots of a marked $3+3$ cubic triangle as known. Suppose one fixed pair of them has distinct roots $u,v$ with $u^2\equiv v^2\pmod d$ for an unknown $d\ge D$, and the three unknown roots satisfy (1) for the same $d$ (possibly a different common square residue). Since $u^2-v^2\ne0$, after the three roots are fixed there are only divisor-many possible $d$. For each $d$ the unknown cube sum is prescribed, so (2) gives $O(M^\eta(1+M/D^2))$ possible ordinary defects. A signed triple of distinct opposite-sign roots with signed ordinary and cubic sum prescribed has divisor-many lifts, by the factorization in the [two-triangle note](primitive-rectangle-packing-and-planar-cut.md). For one triangle followed by the last vertex of a K4 this gives
\[
 O_\eta\big(M^\eta(1+M/D^2)n^5\big).
\]
In particular this gives a fixed saving whenever $n\asymp\sqrt M$ and $D=M^{1/4+\delta}$ for fixed $\delta>0$.

**Two triangles.** After recovering the first triangle, the second triangle shares one edge and three of its four other roots are still unknown once a single additional root is chosen. Suppose its marked modulus $d_2\ge D_2$ divides the difference of the squares of its two known shared-edge endpoints, and the three unknown roots satisfy (1) for $d_2$. Formula (2) works with their signs, even though they can now be mixed. The estimate becomes
\[
 O_\eta\big(M^\eta(1+M/D_1^2)(1+M/D_2^2)n^4\big)
\]
for the actual twelve-distinct lifts; it also bounds their support patterns. The two moduli may be unrelated and composite. No prescribed ordinary defect has been fixed globally before selecting the visible roots.

**One eight-point collision.** Fix any five slots, and assume two of those roots are distinct and their squares are congruent modulo some $d\ge D$. Suppose the three unknown roots share a unit square residue for that modulus. Restrict to eight distinct roots so the signed triple factorization has no zero factor. Exactly the same argument bounds this subcount by
\[
 O_\eta\big(M^\eta(1+M/D^2)n^5\big).
\]
In particular $D\ge\sqrt M$ gives the actual desired exponent in this branch, and no preannounced modulus is needed. More generally the congruence of the two known squares can be replaced by any known rule which restricts the candidates for $d$ to polynomially sized divisors of a nonzero integer of size $M^{O(1)}$ depending on the five known roots. The bound does not say that these modular patterns must capture the typical nondegenerate collision.

For comparison, if all six roots of a triangle satisfy the **same** unit square congruence, the total signed ordinary defect is divisible by $d^2$. At each prime power there are six signs with sum an integer of size at most six, which must vanish by reduction of the cube equality modulo $p^e$. The next coefficient is $3r^2$, a unit, so the signed root sum vanishes modulo $p^{2e}$. This is a useful special case; the one-sided argument does not require all six squared residues to agree.
