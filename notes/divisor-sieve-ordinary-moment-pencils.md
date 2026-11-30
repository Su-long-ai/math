# Ordinary-moment pencils inside the actual divisor–square weights

This is a target-scale bound on certain **marked six-endpoint sieve weights**, including their phantom completions. It does not assume that the candidate fourth cube difference has a lift in \(A\), nor that its putative squared centre is an integer square. It does not assert that the full long primitive residual satisfies a mark.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\ge M^\kappa\) for fixed \(\kappa>0\), and fix the ordered signs \(\epsilon_i\in\{1,-1\}\) of three positive and three negative slots. For six actual roots write
\[
 H=\sum_{i=1}^6\epsilon_i x_i,\qquad
 D=\sum_{i=1}^6\epsilon_i x_i^2,\qquad
 m=\sum_{i=1}^6\epsilon_i x_i^3 .
\]
A candidate row has \(m\ne0\) and an integer \(1\le p\le M\), \(p\mid m\); one may require \(p\) to be an actual positive gap of \(A\), to be long, or to satisfy any other cuts. The [signed kernel](signed-sieve-kernel.md) at this row has weights of absolute value at most one for each fixed ordered sieve-prime pair. The unmarked total candidate mass is \(O_\eta(M^\eta n^6)\) by the divisor bound. All polynomial degrees and height exponents below are fixed.

## 1. A pencil chosen after four actual anchors

After the first four actual roots have been exposed, choose any integer polynomial
\[
                G(p,H,D)=A_1(p)D+B_1(p)H+C_1(p)
\]
of bounded degree and polynomial coefficient height. We require \(G(0,H,D)\) not to be identically zero, and exclude any row \(p\) at which \(G(p,H,D)\) is identically zero as a polynomial in the two defects. When implementing an equation modulo sieve primes avoiding \(p\), one may discard any common formal power of \(p\) in the coefficients before applying these conditions.

The total mass of candidates with the *exact* extra equation \(G(p,H,D)=0\) is \(O_\eta(M^\eta n^5)\). Hence for a set of \(Z\gg n/\log n\) distinct sieve primes \(q\asymp n\), the mass obeying the congruence \(G(p,H,D)\equiv0\bmod q\), averaged over \(q\), is also \(O_\eta(M^\eta n^5)\). For each nonzero integer \(G(p,H,D)\), its polynomial height gives only \(O_\kappa(1)\) such prime divisors. This argument also works if the congruence must hold for **at least one** of two distinct sieve primes \(q,r\) in an ordered-pair average: that candidate has \(O_\kappa(Z)\) eligible pairs. Therefore even the mean of the *absolute* selected kernel summands is at the target scale. No cancellation in the character is needed on this sector. A true collision that merely passes one modular test is **not** thereby removed from the unweighted count: that would require a separate coverage statement. The exact pencil branch is directly removable; a positive proportion of accepted primes in this fixed-resultant construction already forces the exact eliminant to vanish.

For instance, the ordinary alignment \(H\equiv p\bmod q\) is covered, without requiring any real fourth endpoints or a valid square discriminator. In that simple exact branch, fixing the first five roots leaves \(p=H_5+\epsilon_6 x_6\). Reducing \(m=m_5+\epsilon_6 x_6^3\) modulo \(p\) shows \(p\mid m_5-H_5^3\), which is a known integer. If it is nonzero, choose \(p\) by divisors and recover \(x_6\). If zero, it is a genuine quadratic equation in the fifth root with the preceding four held fixed, unless \(H_4=m_4=0\). The latter has only \(O(n^3)\) four-anchor choices (fix three roots and solve the remaining cubic). This yields \(O(n^4)\) exceptional five-anchor choices, and allowing \(n\) sixth roots is harmless. The following argument proves the more general result.

## 2. A polynomial version and its exact two-root obstruction

Let \(G(p,H,D)\) now be any bounded-degree integer polynomial with the same permissible dependence on four anchors. Write \(H_4,D_4,m_4\) for their signed labels and \(\delta,\epsilon\) for the fifth and sixth signs. On \(m_4\ne0\), put \(h=H-H_4\), \(d=D-D_4\), and define the anchored moment curve
\[
 \Gamma(h,d)=
 \begin{cases}
   3\epsilon h d-h^3+2m_4,&\delta=\epsilon,\\
   h^4+3d^2+4m_4h,&\delta=-\epsilon.
 \end{cases}
 \tag{1}
\]
Assume \(G(0,H,D)\) is nonzero and not divisible over \(\mathbb C\) by this irreducible curve polynomial in \(H,D\). Also retain only rows on which
\[
       G(p,H_5+\epsilon X,D_5+\epsilon X^2)
              \quad\hbox{is not identically zero in }X .
 \tag{2}
\]
Then all the preceding exact and modular candidate bounds hold for \(G\). For the affine pencil, (1) cannot divide a nonzero line, and (2) holds whenever the specialization is not the zero polynomial in \(H,D\). In general (1) and (2) are real hypotheses, not presumed regularity of an arbitrary polynomial selector.

**The four-anchor exception.** There are \(O(n^3)\) choices with \(m_4=0\) since any three fix the fourth up to at most one integer. Even with both remaining roots free and all divisor rows these cost \(O_\eta(M^\eta n^5)\). On each fixed remaining four-anchor choice, write the fifth root as \(y\), and define
\[
 \mathcal R(y)=\operatorname{Res}_{X}
 \big(m_4+\delta y^3+\epsilon X^3,\,
 G(0,H_4+\delta y+\epsilon X,D_4+\delta y^2+\epsilon X^2)\big).
 \tag{3}
\]
This is an integer polynomial in \(y\) of bounded degree and polynomial coefficient height, and is **nonzero**. Indeed the first polynomial is absolutely irreducible in \(y,X\): over \(\mathbb C(y)\) its right-hand cubic in \(y\) has three simple zeros and is not a cube. The \((h,d)\)-image of its zero locus is dense in (1). For equal signs use \(2(\delta y^3+\epsilon X^3)=3\epsilon h d-h^3\); conversely a generic \(h,d\) supplies the sum and product of the two roots. The first curve is irreducible since it is linear in \(d\) and its two coefficients are coprime. For opposite signs use \(4h(\delta y^3+\epsilon X^3)=h^4+3d^2\); conversely recover the two roots from their difference and the sum \(d/h\), away from \(h=0\). Here \(h(h^3+4m_4)\) has simple roots, so the second curve is also irreducible. If (3) were identically zero, its first polynomial would divide its second in \(\mathbb C(y)[X]\), making \(G(0,H,D)\) vanish on the whole image, contrary to the curve hypothesis.

Thus only \(O(1)\) actual \(y\) per four anchors can have \(\mathcal R(y)=0\). Allow all \(n\) sixth roots and their divisor rows on these exceptions, for \(O_\eta(M^\eta n^5)\). Otherwise \(p\mid m\) and the exact equation \(G(p,H,D)=0\) show simultaneously that the two evaluated polynomials in (3) vanish modulo \(p\) at the actual sixth root. The integral resultant identity gives \(p\mid\mathcal R(y)\) for arbitrary composite \(p\), even if the second polynomial drops degree in a reduction. There are \(O_\eta(M^\eta)\) candidate \(p\)'s for those five anchors, and (2) leaves \(O(1)\) sixth roots per \(p\). This proves the claim.

## 3. Moving algebraic tags and the native square-centre obstruction

Let \(R(p;Y)\), \(L(p,H,D;Y)\) be integer polynomials of bounded degrees and heights, chosen after four actual anchors. At a sieve prime \(q\), allow any tag \(y_q\) for which both are zero modulo \(q\) (the tag may vary with the prime and the actual candidate). If
\[
               G(p,H,D)=\operatorname{Res}_Y(R(p;Y),L(p,H,D;Y))
\]
satisfies the section 2 hypotheses, the tagged mass still averages \(O_\eta(M^\eta n^5)\); common modular roots imply \(q\mid G\). In particular consider a square-root tag
\[
 R=Y^2-C(p),\qquad
 L=D-D_0(p)-Y(H-H_0(p)),
\]
with any fixed-degree polynomial choices \(C,D_0,H_0\) made after the first four roots. Here
\[
           G=(D-D_0(p))^2-C(p)(H-H_0(p))^2 .
\]
At \(p=0\) this is a nonzero polynomial of degree two, so cannot contain either curve in (1). When the sixth root is substituted its leading term in \(X\) is \(X^4\); (2) holds automatically. No single fixed choice of the root of \(R\) across primes is needed. This differs from a fixed-score tag count: here \(m\) ranges freely over the values of the genuine six-endpoint weights and only \(p\mid m\) is used.

The native square detector instead has the tag \(3pY^2-4m+p^3=0\bmod q\). An informative possible extra filter is \(D-YH=0\bmod q\). At primes away from \(6pY\), the first congruence makes \(Y\) a centre of the virtual fourth chord; translating it by \(-Y\) reflects the centre without changing its score. Translating the first six original roots by \(-Y\) changes their signed cube sum by \(-3YD+3Y^2H\), so the second congruence expresses exactly that this same reflection also preserves their modular score. The natural resultant for these two tests is
\[
                        3pD^2-(4m-p^3)H^2 .
\]
Its specialization at \(p=0\) is \(-4mH^2\), which contains the very hidden cubic used in (3). Thus (3) vanishes identically for this raw choice. Nevertheless the native reflection sector can be bounded by a different arithmetic input.

### The native reflection sector closes, including phantom candidates

Write \(F=3pD^2-(4m-p^3)H^2\). The mean absolute kernel restricted by \(q\mid F\) at at least one of the two sieve primes is \(O_\eta(M^\eta n^5)\); hence the same holds for the actual reflection-tag condition, which implies this divisibility. The nonzero \(F\)'s follow from the prime divisor average in section 1. For the exact \(F=0\) branch put \(k=m/p\in\mathbb Z\). If \(H\ne0\),
\[
                 3(D/H)^2=4k-p^2\in\mathbb Z.
\]
The square of the reduced denominator of \(D/H\) divides \(3\), so that denominator is \(1\). Thus \(H\mid D\), independently of any integer or actual-\(A\) centre lift. This is the additional arithmetic input that was invisible in the specialization at \(p=0\).

Expose five actual roots, with known \(H_5,D_5\); the hidden root \(X\) has sign \(\epsilon\). Then \(H=H_5+\epsilon X\), \(D=D_5+\epsilon X^2\), so
\[
              H\mid D\quad\Longrightarrow\quad
                    H\mid I:=D_5+\epsilon H_5^2 .
\]
If \(I\ne0\), divisor-many signed \(H\)'s determine \(X\); each resulting \(m\ne0\) offers only divisor-many \(p\). For the exceptional five anchors, expand \(I\) in the fifth root \(y\) while its sign \(\delta\) and the first four are fixed:
\[
              I=(\delta+\epsilon)y^2+2\epsilon\delta H_4 y
                          +D_4+\epsilon H_4^2 .
\]
This has at most two roots unless \(\delta=-\epsilon\) and \(H_4=D_4=0\). That exception has at most \(n^3\) four-anchor choices by the ordinary equation alone, then at most \(n\) possible \(y\)'s. So \(I=0\) produces only \(O(n^4)\) five-anchor choices, for which allowing all sixth roots and their divisors still costs \(O_\eta(M^\eta n^5)\). The separate branch \(H=0\) also costs this much, as five roots fix the sixth without using any square relation. This proves the asserted bound.

The proof in fact bounds the full candidate set with reduced denominator of \(D/H\) at most \(J\) by \(O_\eta(M^\eta Jn^5)\): enumerate that denominator \(u\), and use \(H\mid uI\) instead of \(H\mid I\). No independent cofactor tag is needed for the exact reflection equality.

A finite genuine instance is the six-root signed pair of triples \((21,28,33);(24,27,32)\), with fourth chord \((10,5)\). One has \((m,p,H,D)=(875,5,-1,-15)\), centre \(15\) and \(D=15H\) though \(H\ne p\); all four chord values \((-4563,2269,3169,875)\) are pairwise coprime. This only verifies nonemptiness, not a uniform long family or full coverage.

For scope, a modular square centre alone does **not** impose reflection. At fixed \(p,s\) over an inert field \(\mathbb F_q\), the equation in the last two unknown roots is \(m_4+\delta y^3+\epsilon X^3=p(p^2+3s^2)/4\). Unless the right-hand side equals \(m_4\), this is an absolutely irreducible binary cubic and the reflection equation \(D=\pm sH\) intersects it in at most six points for each sign, by Bézout. The excluded \((p,s)\) pairs number \(O(q)\) (at most two per nonzero \(p\)); each allows at most \(q\) pairs \((X,y)\). Thus only \(O(q^2)\) local completed solutions have a reflection shadow, out of \(\asymp q^3\) before this additional test. This is a local barrier, not a count of global integer collisions.

## 4. The lower-moment labels are generically free under the local cube constraint

The missing covering step cannot be an identity just in \(p,H,D\) following formally from the completed cube equation. With the first four roots fixed, treat the last two of the six as \(y,X\), and let the last chord have centre \(s\) and length \(p\). Its entire equation is
\[
      m_4+\delta y^3+\epsilon X^3=\frac p4(p^2+3s^2).
      \tag{4}
\]
Over \(\mathbb C\), for generic \(H,D\) the indicated pair of signed lower moments admits a lift to \(y,X\), by the inversion in section 2. For every \(p\ne0\) and every resulting scalar score, one can then solve for \(s^2\) and choose \(s\) in \(\mathbb C\). Thus the projection of (4) to \((p,H,D)\) is dominant. No nonzero polynomial solely in those three labels, with coefficients prescribed using the four anchors, vanishes on all its completed solutions.

There is also a quantitative local statement. Work over a sufficiently large prime field \(\mathbb F_q\) with \(q\equiv2\bmod3\), and take four fixed distinct anchors modulo \(q\). For every \(p\ne0\) and all \(y,s\) there is exactly one \(X\) in (4), since cubing is bijective. Thus there are \((q-1)q^2\) parameter triples. For fixed \((p,H,D)\), the two lower moments determine at most two \((X,y)\) in the equal-sign case, or a unique pair in the opposite-sign case off \(h=H-H_4=0\). Also \(s^2\) is determined. The opposite-sign exception has \(X=y\) and then \(m=m_4\), allowing at most two \(s\) per \(p\), so costs only \(O(q^2)\) parameter triples.

One can discard \(O(q^2)\) more parameter triples to ensure that the eight roots, including the virtual last pair \((s+p)/2,(s-p)/2\), are distinct modulo \(q\). If \(y\) or either virtual endpoint equals a fixed anchor, or equals each other across their roles, the resulting prescribed linear relation in \((p,y,s)\) gives this bound directly. If \(X\) equals a fixed anchor or a virtual endpoint, then for each \(p,s\) equation (4) uniquely fixes \(y\). For \(X=y\) with equal signs it likewise fixes their common cube for each \(p,s\), since \(2\ne0\); the opposite-sign case was already discarded. Thus all three original distinct-root chord scores are nonzero modulo \(q\); the fourth is nonzero outside \(O(q^2)\) more triples since \(p^2+3s^2=0\) fixes \(s\) up to two choices per \(p\).

There remain \(\gg q^3\) projected labels \((p,H,D)\), each with uniformly bounded lift multiplicity. A bounded-degree nonzero reduced polynomial \(G(p,H,D)\), or even a bounded list of nonzero affine lines in \((H,D)\) chosen independently for each \(p\), covers only \(O(q^2)\) such labels, by the polynomial root bound over the field. This shows why neither the existence of a modular square centre nor local nonzero chord scores force the pencil hypothesis. It is not a global integer counterexample, and does not constrain an argument using joint arithmetic of one actual root set across many primes.

[Finite exact regressions](../experiments/divisor_sieve_ordinary_pencil_checks.py) check the integral resultant divisibility on 425 candidate rows, the two tag identities, and the surviving local label counts at 17, 29 and 47 with both sign patterns. They do not constitute an integer eighth-moment experiment.
