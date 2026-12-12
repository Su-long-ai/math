# A divisor cut for one true pair-sum residue on an actual eight-word

**An unconditional absolute cut, not the global eighth-moment bound.** This makes the existing raw-defect menu concrete for any suitably large modulus (prime or composite) on one actual four-root half, even after observing the opposite half. The earlier \(N_c(h)\ll Ln\) proper-roster rate appears in [the rational companion checkpoint, §5](original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#5-a-single-postselected-polynomial-size-common-denominator-cannot-clear-a-deep-true-star); below are a direct coefficient-factor proof on the unpruned signed integer stock, a zero-defect refinement, and a sharp wrapped Sidon fixture. Compare [the coherent two-score grid](original-coherently-matched-two-score-grid.md): at these large moduli, same score plus same raw pair-sum is a genuinely power-small part of any hypothetical fixed-excess stock, not a matching condition to silently assume.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(f(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\), \(a\ne0\), and \(F(x,y)=f(x)+f(y)\). For four actual roots write
\[
                 S=F(x,y)-F(u,v),\qquad R=x+y-u-v .
\]
For any fixed nonzero pair \((S,R)\) in the actual polynomial-height range, the number \(\mathcal N(S,R)\) of actual ordered tuples with those exact two readings satisfies
\[
 \mathcal N(S,R)\ll_{f,\epsilon}M^\epsilon n;
 \qquad
 R=0,\ S\ne0 \ \Longrightarrow\
 \mathcal N(S,0)\ll_{f,\epsilon}M^\epsilon .                     \tag{1}
\]
Zero score \(S\) is permitted in the first estimate provided \(R\ne0\). The corner \(S=R=0\) is deliberately not included.

## 1. Exact divisor identity, including the collapsed coefficient

Put \(C(w)=aw^3+bw^2+cw+2d\); the binary score is
\(F(u,v)=C(w)-(3aw+2b)uv\), \(w=u+v\). Fix one actual \(x\). Then \(y=w+R-x\), and equality of the two actual scores implies
\[
            3aw+2b\mid G_x(w),\qquad
            G_x(w)=F(x,w+R-x)-S-C(w),
\]
when the left side is nonzero. With \(w_0=-2b/(3a)\), the same integer divides \(N_x=(3a)^3G_x(w_0)\). Indeed multiply the cubic evaluation by \((3a)^3\) and use \(3aw\equiv-2b\bmod(3aw+2b)\); this argument does **not** divide by \(3a\) in a residue ring or require coprimality. The absolute value of \(N_x\) is polynomially bounded with constants depending only on \(f\).

For \(R\ne0\), as a polynomial in \(x\), \(G_x(w_0)\) is quadratic with nonzero leading coefficient \(3aR\), by the absolutely fixed raw sum \(w_0+R\). Thus at most two exceptional \(x\)'s have \(N_x=0\). For all other \(x\), divisor-boundedly many possible nonzero \(3aw+2b\) give \(w\), then \(y\) is fixed and the score fixes \(uv\). The roots \(u,v\) are solutions of an explicit monic quadratic of given sum and product, with at most two orderings. For an exceptional \(x\) and nonzero \(3aw+2b\), take all \(n\) possible \(y\), still at most two orderings. Finally \(3aw+2b=0\) means \(w=w_0\) if integral. The score requires \(G_x(w_0)=0\), so there are still at most two actual \(x\)'s in the \(R\ne0\) case, \(y\) is fixed for each, and there are at most \(n\) possible ordered raw pairs of sum \(w_0\). There is no sign or unit derivative assumption. This proves the first claim for \(R\ne0\).

When \(R=0\), the exact common raw pair sum \(w\) gives the stronger identity
\[
                          S=(3aw+2b)(u-x)(v-x).
\]
If \(S\ne0\), all three integer factors are nonzero. A signed triple factorization determines \(w,u-x,v-x\), then \(u+v=w\) determines \(x\) and the other roots. Right-hand side zero includes repeated roots and the collapsed coefficient; this proof only uses nonzero \(S\). This proves (1).

## 2. A whole true octet ledger and an observed modulus

Re-cut each original ordered score octet as the equality of two actual signed four-root scores \(S\); denote its opposite four actual roots by \(P\). After seeing \(P\), choose **any** integer \(q(P)\ge 1\) and a set \(\mathcal R_P\subseteq\mathbb Z/q(P)\) of at most \(J\) residues. This rule need not be linear, constant across different \(P\), or independent of the observed \(S=S(P)\). For \(S\ne0\), the inner four-root count with \(R\bmod q(P)\in\mathcal R_P\) is at most
\[
                O_{f,\epsilon}\big(M^\epsilon nJ(1+M/q(P))\big),    \tag{2}
\]
since \(|R|\le4M\) and there are at most \(O(1+M/q(P))\) possible true defects per specified residue. With \(q(P)\ge M/n^\eta\), summing over the genuinely present \(n^4\) opposite half choices gives at most
\[
                        O_{f,\epsilon}(M^\epsilon J n^{5+\eta}).
\]
Thus at polynomial height and fixed \(\delta>\eta\), a putative original \(T\ge n^{5+\delta}\) loses a power-small portion to any such native or independently chosen test with \(J\le n^{\delta-\eta-\zeta}\), \(\zeta>0\) fixed and enough room in \(\epsilon\). The usual separately treated \(S=0\) octets are not being counted by the \(S\ne0\) statement. Within a pair-score chart with \(S\ne0\) fixed, the total number of true edges agreeing in raw pair sum modulo a large axis modulus \(q\) is likewise at most the bound (2) with \(J=1\), whether or not their two raw roots are also shown to match. In a near-six row of \(n^{2-o(1)}\) true receivers and \(q=n^{2-\eta+o(1)}\) at \(M\asymp n^2\), only \(n^{1+\eta+o(1)}\) such matches are possible.

At critical raw height \(M=n^{2+o(1)}\), the [Lai–Wu v2 adaptive exact-menu estimate, §2](original-lai-wu-v2-critical-menu-and-denominator-energy.md#2-one-original-four-root-partner-can-forecast-the-others-raw-difference) is sharper: if \(J_{\rm eff}=O(J(1+M/\inf_P q(P)))\) and \(J_2\ll M^{o(1)}n^{5-1/10}\) counts the genuine double-equality stock, the same residue tests count at most \(\sqrt{J_{\rm eff} T J_2}\). A fixed power of savings therefore holds whenever \(J_{\rm eff}\le n^{\delta+1/10-\zeta}\), including large-modulus tests at the fifth scale itself. No new planar theorem is being inferred from the elementary factor proof.

This is an upper cut for **specified** true raw pair residues. It does not give an after-the-fact small list to carry actual winners, or any fixed-power cancellation among the predominantly raw-sum-*different* remainder.

## 3. The linear loss for \(R\ne0\) is real even near raw Sidon

For the actual depressed cubic \(f(X)=X^3+\kappa X\), consider the four positive integers
\[
              (x,y;u,v)=(t+4q,\ 2t-q;\ t-4q,\ 2t+q)
                         \qquad(t>4q).
\]
The exact fixed readings are \(R=6q\) and \(S=126q^3+6\kappa q\), independent of \(t\); choose \(q\) large enough that \(S\ne0\). They are genuine \(q\)-wrapped raw pair-sum edges, not artifacts of a zero score. Take \(p\) an increasing prime, \(q=p^2\), and
\[
 t_i=10p^2+2pi+(i^2\bmod p),\qquad 0\le i<p .
\]
The base values are strict Sidon: equality of ordinary two-sums first gives equal index sums because the errors are between \(0\) and \(2p-2\); reducing the square parts modulo \(p\) then gives equal unordered index pairs (for odd \(p\)). Let \(A\) be the union of the four affine transforms of these true \(t_i\). All roots are positive, \(|A|\asymp p\), \(M\asymp p^2\), \(q\asymp M\), and these \(p\) ordered quadruples are distinct. Every one of the four individual transformed sets has raw fourth moment \(O(p^2)\) by Sidon and scalar affine invariance; the raw \(L^4\) triangle inequality gives the same \(O(p^2)\) order for the union by positive coefficient counting, even if there is overlap. Thus the order \(n\) in the wrapped case cannot be reduced to subpower by mere near-Sidon raw energy. This is a family of true **four-root edges**, not a super-fifth eighth-moment obstruction.
