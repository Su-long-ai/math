# A variable-modulus cut in the ordinary and square defects

This is an arithmetic extension of the [exact bounded-degree curve cut](weighted-horizontal-cuts.md#4-adaptive-algebraic-curves-of-any-fixed-degree). The polynomial defining the congruence can depend on a marked endpoint of the partner. It is chosen once, with bounded degree and height, rather than separately and arbitrarily at every value of that endpoint.

## Statement

Work in the transformed integer coordinates for the odd cubic $X^3+kX$ with fixed $k\in\mathbb Z$. The pure cube is $k=0$. For a fixed integral cubic $P(X)=aX^3+bX^2+cX+e$, $a\ne0$, use the affine image $X=3a x+b$ of the original input set: $k=9ac-3b^2$ and $t=27a^2\ell_P$ because $27a^2P(x)=X^3+kX+\text{constant}$. Denote the transformed set by $\mathcal A$, and its size by $n$. Its entries have absolute value $O_P(M)$; they need not be positive.

For $(x,y;z,d)\in\mathcal A^4$ on level
$$
 (x^3+kx)+(y^3+ky)-(z^3+kz)-(d^3+kd)=t\ne0,
$$
write
$$
 h=x+y-z-d,\qquad q=x^2+y^2-z^2-d^2,\qquad
 w=q-h^2-2dh=-2(x-z)(y-z).
$$
Assume all four cross-side differences are nonzero. Define
$$
 G(H,D)=t-(k+3D^2)H-3DH^2-H^3 .
$$
Let $C(H,Q,D)\in\mathbb Z[H,Q,D]$ have total degree at most a fixed $m$ and coefficient height at most $M^E$ for a fixed $E$ (enlarging a constant is harmless for $M\ge2$). The **non-tautology hypothesis** is
$$
 G(H,D)\ \nmid\ F(H,D):=C\big(H,H^2+2DH,D\big)
 \quad\text{in }\mathbb Q[H,D]. \tag{1}
$$
In particular $F\not\equiv0$. Under (1), for every $\eta>0$, the number of blocks on this level satisfying
$$
                       w\mid C(h,q,d) \tag{2}
$$
is $O_{P,m,E,\eta}(M^\eta n)$, uniformly in the attained level, the polynomial, and the set. In fact one may relax (2) to
$$
 \frac{|w|}{\gcd(|w|,|C(h,q,d)|)}\le K,\qquad K\ge1, \tag{3}
$$
at a cost $O_{P,m,E,\eta}(K M^\eta n)$. The convention $\gcd(|w|,0)=|w|$ includes exact curve incidences.

## Proof

Put $s=x+y-z=h+d$. Expanding in the two differences $x-z,y-z$ gives
$$
 2(x^3+y^3-z^3)=2s^3+3(s+z)w
 \quad\Longrightarrow\quad
 2G(h,d)=3(s+z)w.
$$
In particular $w\mid2G(h,d)$. Also $q\equiv h^2+2dh\pmod{w}$, so
$$
 C(h,q,d)\equiv F(h,d)\pmod{w}.
$$
In the relaxed case let $g=\gcd(|w|,|C(h,q,d)|)$; then $g$ divides both $F(h,d)$ and $2G(h,d)$. In the exact case take $g=|w|$.

**The resultant is not the zero polynomial.** Regard $G$ as a quadratic in $D$ over $\mathbb C(H)$. Its discriminant is
$$
 -3H^4-12kH^2+12tH.
$$
It has a simple zero at $H=0$ because $t\ne0$, so it cannot be a square in $\mathbb C(H)$. The coefficients of $G$ as a polynomial in $D$ have no common nonconstant factor in $\mathbb C[H]$: the leading coefficient is $-3H$ and the constant term at $H=0$ is $t$. Thus $G$ is absolutely irreducible. As a polynomial in $H$ it also has unit leading coefficient $-1$. It follows from (1) and Gauss's lemma that $F$ and $2G$ have no common factor over $\mathbb Q(D)[H]$. Therefore
$$
                     S(D)=\operatorname{Res}_{H}(F,2G)\in\mathbb Z[D]\setminus\{0\}.
$$
Its degree is $O_m(1)$ because both input degrees are bounded. Its value at each allowed $d$ is of size $M^{O_{P,m,E}(1)}$: $t=O_P(M^3)$ and the Sylvester determinant has bounded dimension and entries of polynomial size. The resultant Bézout identity over $\mathbb Z[D][H]$, evaluated at $(h,d)$, gives $g\mid S(d)$. This evaluation is legitimate even if the degree of $F(H,d)$ drops under specialization; no equality of specialized degrees is used.

**Nonexceptional $d$.** If $S(d)\ne0$, there are divisor-many positive $g$ to choose from. Since $|w|=g j$ for some $1\le j\le K$, there are $O_{P,m,E,\eta}(K M^\eta)$ signed possibilities for $w$, with slightly smaller intermediate exponents as needed. Neither $h$ nor $q$ needs to be separately chosen. Fix $w\ne0$ and factor
$$
 (x-z)(y-z)=-w/2.
$$
Write the two fixed signed factors as $\alpha,\beta$. With $x=z+\alpha$, $y=z+\beta$, the level equation becomes a cubic in $z$ with leading coefficient $1$:
$$
 (z+\alpha)^3+(z+\beta)^3-z^3-d^3
       + k(z+\alpha+\beta-d)=t.
$$
There are at most three possibilities for $z$, hence for the whole block, per ordered factorization. Summing over $d\in\mathcal A$ gives the claimed bound up to the exceptional values.

**Exceptional $d$.** The polynomial $S(D)$ has only $O_m(1)$ integer zeros. Fix such a $d$ and fix $x$ in at most $n$ ways. This leaves a fixed difference of two cubic values for $y,z$. If the difference is nonzero, $y-z$ divides it, and each prescribed nonzero difference $y-z$ yields a genuine quadratic with at most two choices of $z$. If the difference of values vanishes, the excluded equality $y=z$ would give the free diagonal, but off that diagonal
$$
 y^2+yz+z^2=-k.
$$
The form on the left is positive definite, so there are only $O_k(1)$ pairs for fixed $k$. Thus the exceptional values cost $O_{P,m,\eta}(M^\eta n)$ in total, without any further use of the congruence. This finishes the proof.

## Mixed eight-point use and its limit

Reverse the orientation of one of the two four-point blocks so both have the same cubic defect. On each first block at $t\ne0$, one may choose a polynomial $C$ with the same fixed degree and height bounds and satisfying (1) at that level. The partner count just proved is $O_{P,m,E,\eta}(M^\eta n)$, so summing over at most $n^4$ first blocks gives target-scale mixed cost $O_{P,m,E,\eta}(M^\eta n^5)$. For $L$ such polynomials per first block and relaxed cofactor $K$ the cost is $O_{P,m,E,\eta}(L K M^\eta n^5)$. In particular a subpower-size family and subpower cofactor are harmless after rescaling epsilon. The zero cubic level is a separately bounded branch, not an application of this statement.

The cut is genuinely a congruence rather than an exact equation: for example, at the pure-cubic block $(4,5;3,2)$ one has $t=154$, $w=-4$, and $h=4$, so $C(H,Q,D)=H$ satisfies (1) and (2) even though its value is nonzero. One can also let the chosen polynomial involve $D$, e.g. impose $w\mid h+rd-s_0$ with polynomial-size integers $r,s_0$ fixed from the first block; a nonzero affine-linear polynomial $H+rD-s_0$ cannot be divisible by the irreducible cubic $G$.

**Why the universal resultant identity cannot supply the cut.** The polynomial
$$
 \mathcal U(H,Q)=H^4+3Q^2+4kH^2-4tH
$$
is $12R$ at an actual block, and $w=-2(x-z)(y-z)$ always divides it. Precisely this automatic condition is forbidden by (1), since
$$
 \mathcal U\big(H,H^2+2DH\big)=-4H G(H,D).
$$
More generally the reduction of $F$ modulo the monic-up-to-sign polynomial $G$ in $H$ must be nonzero. A vanishing reduction makes $S(D)$ identically zero and supplies no arithmetic bound. Unlike an exact zero-locus argument, one cannot simply discard a factor before imposing the congruence: divisibility of a product need not imply divisibility of either factor by the same modulus.

The estimate controls any preselected admissible cut, even if its coefficients are chosen from the whole first block and it depends polynomially on the marked partner endpoint. It does not show that a generic partner, or a positive proportion of a high-energy fibre, fulfills one of a small family of such **non-tautological** congruences. That would require a new structural or averaged argument; choosing the polynomial after knowing each entire partner does not establish the required uniform finite-family bound.
