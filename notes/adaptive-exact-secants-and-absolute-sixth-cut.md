# An absolute six-root cut for adaptive exact third-secant ratios

**The ratio menu can depend arbitrarily on three actual roots.**
For equal score triples of any fixed or polynomial-height depressed
integer cubic, fix one true paired chord's two endpoints and one
more actual source root. If the ratio of the actual third secant
point's step to the known step belongs to a list of size \(J\) supplied
on those three anchors, all such six-root collisions cost
\[
                    O_\eta(M^\eta(1+J)n^3).
\]
No true prime label must be fixed or summed. The third intersection
need not be in the input, integral, or distinct from the other two
intersections. This is an independent exact-ratio selector, not an
argument forcing every deep collision into such a list.

For \(f(X)=X^3+kX\) with \(k\in\mathbb Z\) of polynomial height, let
\(P=(P_1,P_2,P_3)\) and \(Q=(Q_1,Q_2,Q_3)\) be two actual signed
triples, each role drawn from a prescribed set of at most \(n\)
integers of polynomial height in \(M\). Assume \(F(P)=F(Q)\),
where \(F=\sum_i f\). Here signed variables can be independently
reoriented before putting their scores on the two sides; the sets
may cross zero. Write their three genuine nonzero differences
\[
 u=Q_1-P_1,\qquad v=Q_2-P_2,\qquad w=Q_3-P_3.
\]
Cases with a coordinate difference zero can be paid directly at
\(M^\eta n^3\): choose the common value in at most \(n\) ways,
and the remaining binary score energy is \(O(M^\eta n^2)\).
Indeed a nonzero signed binary sum at fixed score is divisor-thin;
the zero binary score has only \(O(n)\) pairs, since one value
gives at most three possibilities for the other. Thus assume all
three differences nonzero. Then \(A=u^3+v^3+w^3\ne0\) by Fermat
for exponent three.

The [score expansion](secant-third-point-deep-lattice.md) along
\(P+t(Q-P)\) has roots \(0,1,r\), with multiplicity allowed and
\(r\) rational of polynomial height at every actual collision.
Consequently its true quadratic and linear coefficients give
\[
 \begin{split}
 B&=3(P_1u^2+P_2v^2+P_3w^2)=-(1+r)A,\\
 C&=(3P_1^2+k)u+(3P_2^2+k)v+(3P_3^2+k)w=r A .
 \end{split}
\]
These equalities remain valid at \(r=0\) and \(r=1\).

## 1. Exact resultant of two polynomials in one genuine difference

At fixed \(P_1,Q_1,P_2\), for a supplied \(r=a/b\) in reduced
rational form with \(b>0\), define the integer polynomials
\[
 \begin{split}
 E(V)&=(a+b)(u^3+V^3)+3b(P_1u^2+P_2 V^2),\\
 D(V)&=a(u^3+V^3)-b((3P_1^2+k)u+(3P_2^2+k)V).
 \end{split}
\]
At an actual completion,
\[
 \begin{split}
 E(v)&=-3b\,P_3 w^2-(a+b)w^3,\\
 D(v)&=b(3P_3^2+k)w-a w^3.
 \end{split}
\]
Thus \(w^2\mid E(v)\) and \(w\mid D(v)\). If the two polynomials
are coprime over \(\mathbb Q\), their nonzero integer eliminant
gives a fixed signed divisor list for \(w\), of size \(M^{o(1)}\).
The height bounds are uniform: discard a supplied \(r\) of superpolynomial
height if it cannot be a true secant ratio at the actual coordinate
height, or simply use the polynomial-height expression \(r=-B/A-1\)
on every nonempty branch.

Once \(w\ne0\) is fixed, eliminate \(P_3\) exactly between the two
displayed equations. This gives
\[
 (E(v)+(a+b)w^3)^2
       -3b w^3 D(v)-3ab w^6+3b^2 k w^4=0 .
\]
It is nonconstant in \(v\). When \(r\ne-1\) the leading term has
degree six and nonzero coefficient \((a+b)^2\); when \(r=-1\)
the degree-four term is nonzero if \(P_2\ne0\), and if \(P_2=0\)
the nonzero leading term is the cubic from \(D(v)\). Thus each
\(w\) gives only boundedly many \(v\)'s, and the first displayed
completion equation determines \(P_3\). All of \(Q\) is determined
at this point. The per-anchor count is \(O(M^\eta)\) per ratio.

## 2. One exceptional source set, simultaneously for all rational ratios

Crucially, the exceptional actual first triples do **not** depend
on the competing ratios. In fact
\[
 (E(V)-D(V))/b
 = f(Q_1)-f(P_1)+f(P_2+V)-f(P_2)
\]
is a monic cubic in \(V\), independent of \(r\). If this cubic is
irreducible, \(P_2\ne0\) and \(f'(P_2)\ne0\), then \(E,D\) are
coprime for **every** rational \(r\). Otherwise a common root
would force the irreducible cubic to divide \(E\); at \(r=-1\)
its degree is at most two and the \(V^2\) coefficient is nonzero.
For any other \(r\), its leading coefficient would fix the
proportionality with that monic cubic, but \(E\) has zero
\(V\)-coefficient and the monic cubic has \(f'(P_2)\ne0\).
This is impossible.

There are only \(O(M^\eta n^2)\) genuine triples of exposed
anchors outside these hypotheses. The direct exclusions
\(P_2=0\) or \(f'(P_2)=0\) are bounded choices of \(P_2\).
With \(Q_1\ne P_1\), the first signed score difference
\(N=f(Q_1)-f(P_1)\) can be zero only on the fixed definite
binary norm \(Q_1^2+Q_1P_1+P_1^2=-k\), giving only
divisor-many true first pairs. For \(N\ne0\), reducibility
of the monic cubic means it has a rational root and hence
an integer root \(V_*\); the resulting \(Z=P_2+V_*\) has
polynomial height and satisfies the nonzero exact binary
difference
\[
                     f(P_2)-f(Z)=N.
\]
For each actual \(P_1,Q_1\), the binary divisor bound thus
pins only \(M^{o(1)}\) possible **actual \(P_2\)**, with no
requirement that \(Z\) belong to a root set.

Pay all these exceptional anchors once: choose actual \(Q_2\) in
\(n\) ways, and \(P_3,Q_3\) have a fixed opposite binary score.
Nonzero score uses divisors; zero with the actual difference
\(w\ne0\) is the definite fixed norm
\(P_3^2+P_3Q_3+Q_3^2=-k\), also divisor-thin. Thus the entire
exceptional set costs \(O(M^\eta n^3)\), independently of \(J\).
On the remaining anchors apply §1 to each supplied ratio.
This proves the theorem with the asserted **adaptive** scope.

A general integral cubic is reduced to this shape by the standard
injective integral affine depression; its constant cancels between
the two exact equal triples and the line parameter \(r\) is not
changed by the affine coordinate transformation. Polynomial heights
and the possible constant-one shifts merely alter fixed exponents
inside the divisor bounds.

## 3. An all-prime corollary in an explicit deep sector

Suppose the six roots are actually matched modulo \(q^2\),
so their primitive step \(g=\gcd(|u|,|v|,|w|)\) is divisible
by \(q^2\). Write the actual third secant point as \(P+s(U/g)\),
where \(U=(u,v,w)\), and assume \(s\in q^2\mathbb Z_q\) with
reduced denominator \(d_s\le n^\tau\). If also
\(g/q^2\le n^\sigma\), the reduced denominator of \(r=s/g\)
is at most \(n^{\sigma+\tau}\). If that third geometric point
has coordinates \(O(M)\) and at least one actual gap
is \(\gg M^{1-\rho}\) in the same genuine coordinate units,
then \(|r|\ll M^\rho\). Hence this sector uses only
\(O(M^\rho n^{2\sigma+2\tau})\) rational ratios globally, even
without \(q\) being known. The theorem absorbs it at the deep
sixth scale \(n^{3+\epsilon}\) whenever
\[
             M^\rho n^{2\sigma+2\tau}<n^{\epsilon-c}
\]
for a fixed margin \(c>0\), after subpower losses.
Each true \(q\) and own \(p\) attaches by divisors of genuine
nonzero matched gaps; no entire-band factor is introduced.
The extra secant closeness, bounded height and normalization
conditions here are not implied by the original depth-two
stratum. In particular the existing regular depth-two and
repeated-hub fixtures have a third parameter of \(q\)-adic
valuation zero, not two.

[Lean algebra](../GoldbachResearch/TripleSecantAlgebra.lean) and
[exact regression](../experiments/adaptive_secant_ratio_checks.py)
check the symbolic resultants and a genuine six-distinct signed
pure-cube example with \(r=2\).

## 4. A second adaptive selector without predicting the third ratio

The supplied number can instead be one different actual ratio.
Retain the same exceptional-anchor deletion from §2 and write
\[
 \begin{split}
 A_0(V)&=u^3+V^3,\quad B_0(V)=3(P_1u^2+P_2V^2),\\
 C_0(V)&=(3P_1^2+k)u+(3P_2^2+k)V,\qquad
 G_0=A_0+B_0+C_0 .
 \end{split}
\]
Here \(G_0\) is the irreducible monic cubic of §2.
At actual \(v\), the zero case \(A_0(v)=0\) pins \(v=-u\),
and can be paid by the true binary difference or definite
zero norm. Otherwise \(G_0(v)\ne0\). The genuine number
\[
 K=\frac{(1+r)A_0(v)+B_0(v)}{G_0(v)}
   =\frac{w\,[3P_3+(1+r)w]}{3P_3^2+3P_3w+w^2+k}
 \tag{4}
\]
can be prescribed **instead** of the unknown \(r\).
The second expression uses the two exact secant coefficient
identities and the genuine last binary score; no pole
convention or approximate scalar value is used.

At fixed supplied \(K=a/b\) in reduced rational form,
\(1+r=(K G_0(v)-B_0(v))/A_0(v)\). Substitute this into
\(B_0(v)+3P_3w^2=-(1+r)(A_0(v)+w^3)\), and multiply by
\(bA_0(v)\), to get the integer divisibility
\[
                 A_0(v)\mid (aG_0(v)-bB_0(v))\,w^3 .
 \tag{5}
\]
Also \(w\mid G_0(v)\) by the exact score, independently of
the supplied \(K\). Subtract \(a A_0(v)\) from the factor
on the right of (5) and put
\(P_*=(a-b)B_0+a C_0\). This polynomial is nonzero:
if \(a-b\ne0\) use its \(V^2\)-coefficient and \(P_2\ne0\);
otherwise use \(a\ne0\) and the derivative coefficient
\(f'(P_2)\ne0\). Its degree is at most two, whereas \(A_0\)
has degree three. Divide \(A_0,P_*\) by their polynomial
gcd over \(\mathbb Q\), clearing all fixed denominators.
The resulting denominator-side polynomial \(A_*\)
is nonconstant. At an actual \(v\) with \(A_0(v)\ne0\),
cancelling the actual common factor in (5) leaves
\[
               A_*(v)\mid c_* P_1^*(v)G_0(v)^3
\]
up to a nonzero fixed polynomial-height clearing constant
\(c_*\), where \(P_1^*\) is the other reduced polynomial.
They are coprime, and \(A_*\) is also coprime to \(G_0\)
because \(A_0=u^3+V^3\) is reducible over \(\mathbb Q\)
and \(G_0\) is irreducible cubic. Their fixed eliminant
gives a divisor list for \(A_*(v)\); the nonconstant
map \(A_*\) fixes boundedly many \(v\)'s per listed value.
The remaining two actual roots now have the same fixed
nonzero binary score and are divisor-thin. All coefficient
heights are polynomial since a realized \(K\) in (4)
has that height. Thus an arbitrary \(J\)-menu of \(K\)'s
conditioned on the same three actual anchors again gives
\(O(M^\eta(1+J)n^3)\), even though it does not enumerate
\(r\) numerically.

For a true depth-two comparison, if the primitive cubic
direction coefficient \(\sum_i (U_i/g)^3\) is a \(q\)-unit
and the last row derivative is a unit, then \(K\in
q^2\mathbb Z_q\). Indeed \(g\) is divisible by \(q^2\),
\(r+1=-B/A\) has valuation at least \(-v_q(g)\), and
\(w\) is divisible by \(g\), so the square bracket in (4)
is \(q\)-integral. The denominator is a unit at the true
last row. This native \(q^2\)-zero does **not** supply
a short numerical menu of \(K\)'s. It differs from
requiring \(s\in q^2\mathbb Z_q\) in §3; the third
point can have a unit parameter here.
