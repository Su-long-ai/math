# True composed defect forecasts: close the low-degree bad-denominator resonance

**Proved at the fully locked scale.** In the input and light-row regime of
[the implicit forecast cut](fully-locked-implicit-defect-predictors.md),
supply from the first actual top edge, first actual bottom endpoint, and
the labels a list of \(J\) composed forecasts *linear in the score*:
\[
     L(V,H)=a(H)G_0(V)+b(H),\qquad
     G_0(V)=U_1+D_V(y_1),\quad D_v(y)=f(y+v)-f(y),
     \quad f(z)=z^3+kz .
\]
Here \(a,b\in\mathbb Z[H]\) are coprime over \(\mathbb Q\),
\(a\ne0\), and degrees and coefficient height are as in the implicit
cut. In the resonant case \(G_0(V)-U_2\mid L(V,u_2)\), the total is
\(O_{\eta}(M^\eta J n^4)\) in any of the following situations:

1. \(a\) is nonconstant, or the polynomial \(F=-b/a\) has \(F(0)\ne0\).
2. \(F=-b/a\) is a polynomial of degree at most three.
3. \(F\) is a polynomial, \(F(0)=0\), and its actual \(q\)-denominator
   passes the lift cutoff in §4.

The usual \(s\)-transport condition \(L(0,W)\not\equiv 0\pmod s\)
is needed only when a proof below uses the corresponding finite
list of ordinary \(s\)-residues. It holds **automatically** for all
polynomial \(F\) with \(F(0)=0\) using the primitive normalization
of \(D-F(H)\) and the true both-open conditions. For the full
prediction (including the nonresonant case), assume this transport
condition; in particular the entire polynomial \(F(0)=0\) case of
degree at most three is covered with **no unit-denominator
hypothesis at either marked prime**. Neither irreducibility of
\(L\) nor a supply of \(U_2,u_2\) is assumed.

This is a uniform sparse cut for a supplied prediction, not a
proof that a polynomial predictor exists on a high-moment fibre.

## 1. The two simultaneous true equations

Keep the same notation and endpoint orientation as in the previous
cut. Put \(u=x_2-x_2'\ne0\), \(v=y_2'-y_2\ne0\),
\(S=x_2+x_2'\), \(W=y_2+y_2'\), and \(H_2=u+v\).
Both-open means in particular \(q\mid u\), \(q\nmid v\),
\(s\mid v\), \(s\nmid u\), and \(s\nmid U_1\). The two actual
chords and the first actual bottom endpoint give
\[
   4U_2=u(u^2+3S^2+4k),\qquad
   4(d-U_2)=v(v^2+3W^2+4k),\qquad d=G_0(v_1).
\]
In the composed resonance the monic division simply gives
\(a(u)U_2+b(u)=0\). The exact prediction also gives
\(a(H_2)d+b(H_2)=0\). When \(F=-b/a\) is polynomial, these are
\[
                  U_2=F(u),\qquad d=F(u+v).              \tag{1}
\]
The second equality is independent of the congruence \(s\mid v\);
discarding it would give a weaker resonance problem.

For nonconstant \(a\), the nonzero integer \(a(u)\) divides \(b(u)\).
By the Bézout identity for integer resultants it divides the fixed
nonzero \(\operatorname{Res}(a,b)\), so there are divisor-many
\(u\)'s and each fixes \(U_2\). If \(F\) is polynomial, choose a
positive denominator \(m\) such that \(mF\) is integral. In (1),
the actual \(u\mid U_2\) then implies \(u\mid mF(0)\).
If nonzero this likewise pins \(u\) and \(U_2\) up to divisor-many
choices. Either way, choose the actual second top roots from
their nonzero score, spend \(B_s\) on \(y_1'\), and
finish at the fixed nonzero second bottom score. No \(s\)- or
\(q\)-primitivity of the forecast is needed for this resonant count.

If using \(s\)-transport, \(u\equiv H_2\bmod s\) is in the
bounded root list of \(L(0,H)\bmod s\). Both-open and
\(U_2\equiv U_1\bmod s\) then give boundedly many \(s\)-residue
pairs for the actual second top roots. In the common retained
root set this gives \(O(B_s)\) top edges, using the actual
\(q\)-match and the injective \(qs\)-cells. If \(F(0)=0\) and
\(mD-mF(H)\) is primitive integral, the transport polynomial
is \(mU_1-mF(H)\). For \(s\nmid m\) the constant is a unit;
for \(s\mid m\) the primitive numerator must have a coefficient
nonzero mod \(s\), and its constant is zero. This proves automatic
transport. If \(G_0(V)-U_2\) is coprime to \(L(V,u)\), the
previous true resultant argument still applies to this \(L\):
\(v\) divides both \(G_0(v_1)-U_2\) and \(L(v_1,u)\).
The specialization \(L(V,H_2)\) cannot be identically zero in
\(V\), since \(a,b\) cannot both vanish at \(H_2\). A reducible
completion cubic is already controlled by the forecast-free
cut. Thus only the resonant analysis here is new.

## 2. Low-degree polynomial forecasts at a prime dividing their denominator

Write \(F(T)=A T^3+B T^2+C T\), allowing lower degrees.
By (1) and the true second-bottom centre identity, divide
the nonzero \(v\) to get
\[
   3W^2=(4A-1)v^2+(12Au+4B)v+12Au^2+8Bu+4(C-k).       \tag{2}
\]
Let \(a_0=4A-1\), \(b_0(u)=12Au+4B\), and
\(c_0(u)=12Au^2+8Bu+4(C-k)\). If \(a_0\ne0\), the
discriminant is
\[
 \begin{aligned}
 \Delta(u)&=b_0(u)^2-4a_0c_0(u)\\
 &=48A(1-A)u^2+32B(1-A)u+16\{B^2-(4A-1)(C-k)\}.
 \end{aligned}                                                   \tag{3}
\]
First suppose \(\Delta(u)\ne0\). Use \(s\)-transport for the
\(O(B_s)\) actual second top choices. At each fixed top pair,
(2) has only \(O_\eta(M^\eta)\) integer \((v,W)\) in the
original height bounds, uniformly in the allowed coefficients.
Indeed let \(m_1>0\) clear the denominators of \(a_0,b_0,c_0\),
with integer coefficients \(a_*,b_*,c_*\) after multiplying.
Completing the square gives
\[
     (2a_*v+b_*)^2-12a_*m_1 W^2=b_*^2-4a_*c_*\ne0 .
\]
In the split case this is an integer product of a fixed
nonzero integer. Otherwise the two factors are algebraic
integers in a quadratic field. Their principal ideals each
divide the fixed polynomial-height integer, giving a
divisor-many list uniformly in the field, even when its
discriminant varies. For a fixed ideal, the two absolute
embedding values of a factor have polynomial upper bounds
and, by the nonzero fixed norm, polynomial lower bounds.
There are \(O(1+\log M)\) such possible logarithmic unit
translates in a real quadratic field (the fundamental-unit
log has an absolute positive lower bound), and boundedly
many in an imaginary quadratic field. Thus no class-group
or regulator upper estimate is needed. Finite \(v,W\)
determine the actual bottom pair and \(d\), then the monic
cubic \(G_0(v_1)=d\) determines the finite choices of
\(v_1\). There is no second \(B_s\) factor.

If the polynomial (3) is not identically zero, its at most
two exact zeros can be handled in reverse: pin \(u\) and
\(U_2=F(u)\), and spend \(B_s\) only on \(y_1'\).

If (3) vanishes identically and \(a_0\ne0\), either
\((A,B,C)=(0,0,k)\) or \(A=1,\ C=k+B^2/3\).
In the first case (2) says \(3W^2=-v^2\), impossible.
In the second set \(b=B/3\). The two true centre identities
give \(S=\pm(u+2b)\) and \(W=\pm(v+2u+2b)\).
In the plus branch the top roots are \(u+b,b\), and in the
minus branch they are \(-b,-u-b\). In the plus branch the
bottom roots \(y_2,y_2'\) are \(u+b,H_2+b\), and in the
minus branch they are \(-H_2-b,-u-b\).
Matching signs force a shared actual root; opposite signs
would make one top endpoint the negative of one bottom
endpoint, impossible for the common-sign input. This
exact zero norm cannot supply an admissible four-distinct
block. It is not discarded by an estimate on a degenerate norm.

It remains to check \(A=1/4\), for which (2) is linear
in the signed length and the norm argument cannot be used.
Here \(A\) is \(q\)-integral. From (1), \(F(u)/u=U_2/u\)
is an integer and \(F(H_2)/H_2=d/H_2\) is \(q\)-integral,
since \(H_2=u+v\) is a \(q\)-unit. Subtract the quadratic
term \(AT^2\) at each; the difference of the remaining
two integral values in \(\mathbb Z_{(q)}\) is \(Bv\).
As \(q\nmid v\), it follows that \(B\), then \(C\), are
\(q\)-integral. The primitive normalization of the
composed forecast therefore has \(q\)-unit coefficient
of \(D\), and its lowest homogeneous part (degree one)
is nonzero at \(q\). The [original true-cofactor
argument](fully-locked-implicit-defect-predictors.md#3-composed-forecasts-with-a-nonzero-lowest-form-at-the-actual-q)
now applies. In particular this exceptional leading
coefficient never needs a genuinely \(q\)-bad conic cut.

## 3. Overall normalization and a genuine bad-denominator fixture

In all branches there are at most \(O_\eta(M^\eta B_s)\)
completions per choice of first three real anchors and forecast.
There are \(nB_q\) choices of the first actual \(q\)-edge,
and \(n\) for the first bottom root, at each \(q,s\).
The actual nonzero own gap gives divisor-many \(p\)'s.
The total is \(O_\eta(M^\eta J n^4)\) on summing \(q,s\).
Here it is essential to spend \(B_s\) in exactly one of
the two places. This is the required scale before
internal colour selection.

The [exact check](../experiments/linear_score_composed_predictors_checks.py)
uses the actual reflected fixture at \((p,q,s)=(5,11,13)\).
One fixed supplied predictor has
\(A=1/11,\ B=-133563/253,\ C=-255419/23\).
The primitive degree-one part really vanishes modulo \(11\);
nevertheless the exact irreducible \(G_0(V)-U_2\) is resonant,
the true \(11\)- and \(13\)-contacts are both open, and (2)
has a nonzero discriminant at the actual bottom pair.
This exhibits a branch not handled by the previous low-form
rule. It is a finite arithmetic test, not an assertion that
such forecasts are automatically available. The polynomial
identities (2)–(3) are checked in
[Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).

## 4. A high-denominator cut in any fixed degree

Let \(F(T)=TJ(T)\), and assume \(J\) has a genuine
\(q\)-denominator: let \(e>0\) be least such that
\(P(T)=q^e J(T)\in\mathbb Z_{(q)}[T]\).
Thus \(\bar P\) is not the zero polynomial; put
\(D_q=\deg\bar P\). At a true resonance,
\(v_q(P(u))\ge e\) and \(v_q(P(H_2))\ge e\), by exactly
the same two integer evaluations used above.
They reduce respectively to \(0,\bar H_2\ne0\pmod q\).
Hence \(D_q\ge 2\), and both residues are roots of \(\bar P\).
Let their multiplicities be \(r_0,r_H\).

The integer solutions to \(v_q(P(t))\ge e\) in an
ordinary residue of multiplicity \(r\) occupy at most \(r\)
classes modulo \(q^{\lceil e/r\rceil}\). For proof factor
\(P\) over a splitting field of \(\mathbb Q_q\), and rewrite
each nonintegral-root factor \(T-\alpha\) as
\((-\alpha)(1-T/\alpha)\). The resulting scalar is a unit:
the remaining integral linear factors and the normalized
nonintegral-root factors have nonzero product after
reduction, while \(P\) is primitive at \(q\).
Exactly \(r\) integral roots (counting multiplicity)
reduce to the specified residue. For a true \(t\) in
that residue only their differences contribute positive
valuations. At least one is at distance valuation
\(\ge e/r\) from \(t\); all integers so close to one
chosen algebraic root occupy a single class modulo
\(q^{\lceil e/r\rceil}\), by the ultrametric inequality.

Therefore, if
\[
             s q^{\lceil e/\min(r_0,r_H)\rceil}\gg M,       \tag{4}
\]
then either \(u\) or \(H_2\) has only boundedly many exact
possibilities. Use the \(s\)-transport list and CRT,
since \(u\equiv H_2\pmod s\) and their true height range
is \(O(M)\). Sum over the boundedly many possible unit
roots \(\bar H_2\), not over all \(q\) residues. If \(u\)
is pinned, use \(U_2=F(u)\) and spend the single \(B_s\)
on \(y_1'\); if \(H_2\) is pinned, use \(d=F(H_2)\),
then spend the single \(B_s\) on the true second top
edge. In the latter case \(G_0(v_1)=d\) is monic
cubic and the remaining score completion is divisor-sized.
As \(r_0+r_H\le D_q\), a sufficient uniform cutoff is
(4) with \(\min(r_0,r_H)\) replaced by
\(\lfloor D_q/2\rfloor\). A small \(q\)-denominator
in higher degree need not pass this cutoff; a
generic higher-degree norm is not controlled here.
