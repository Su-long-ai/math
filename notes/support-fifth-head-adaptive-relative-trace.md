# Arbitrary relative-trace predictions seeing the fifth physical root are power-small

**Unrestricted scalar eighth moment OPEN.** The exact trace forecast is allowed to see a whole source quartet **and a specified actual target root**. It can choose an arbitrary value for each such input, including on the smooth genus-one locus without rational 2-torsion. The positive target-scale estimate is \(L\sqrt{nWT}\), not an unconditional \(Ln^5\) absolute bound for arbitrary \(T\). In particular on every fixed-power excess this cuts all short adaptive forecasts on the same original measure. No small menu supplying the unrestricted scalar excess is asserted.

Use \(f(z)=z^3+\kappa z\) fixed, an \(n\)-element actual raw dictionary in \([-M,M]\), and \(L=M^{o(1)}\). Let source and target matrices be the genuinely read
\[
 C_E=\begin{pmatrix}a&b\\ B&A_0\end{pmatrix},\qquad
 C_F=\begin{pmatrix}h&k\\ K&H\end{pmatrix}.
\]
Here \(a,b,h,k\) are the two literal signed chord gaps on each side, with their actual opposite-placed quadratic cofactors \(A_0,B,H,K\), and \(\det C_E=\det C_F=s\) is the original true level. Their literal relative determinant trace is
\[
               \tau(E,F)=aH+A_0h-bK-Bk .
\]
For each \(E\) and an actual upper head \(x\) of the target \(F\), allow an arbitrary forecast \(\lambda_E(x)\), **with no degree, field or height restriction on the function**. It cannot see any of the other target roots. A particular attained value is of course an integer. The analogous theorem for any one specified target slot follows from the same monic identity or exchanging the two chord columns consistently on both sides.

Write \(U_s\) for the original roster mass at the actual level (weights in \([0,1]\)); \(W=\sum_s U_s\le n^4\), \(T=\sum_s U_s^2\). On this original stock the mass with at most \(J\) nominated values per \(E,x\) that really hit is
\[
             \boxed{\quad O\!\left(Ln^5+LJ\sqrt{nWT}\right).\quad}       \tag{1}
\]
The \(Ln^5\) cut can be omitted on the already screened stock below. Edge masks can only decrease the measure; \(W,T\) in (1) remain the original level sums, not the reweighted sums after such masks. Thus if \(T\ge n^{5+\delta}\) and \(M\) is polynomial in \(n\), the ratio to \(T\) is at most \(L(n^{-\delta}+J n^{-\delta/2})\). The [four-root forecast theorem](https://github.com/Su-long-ai/math/blob/da627e60026a5c3289c7ceac43e68ec6c6016542/notes/support-adaptive-relative-trace-fifth-power.md) has the sharper absolute \(LJ n^5\) without the fifth root and cannot be silently used here.

## 1. Preliminary actual cuts, including two small source-equivalence classes

Discard the true \(s=0\), zero gaps, zero lower cofactors, and either shore's resonance
\[
          4s=h^3-k^3+4\kappa(h-k)
\]
at combined cost \(Ln^5\). These are the same original cuts as in the four-root forecast theorem. In brief the true nonzero binary score divisor bound gives \(U_s\ll Ln^2\), and the zero scalar level has \(U_0\ll Ln^2\). For any one exact zero gap or zero cofactor there are only \(O(n^3)\) raw rows: in the latter case fix one endpoint and solve a definite quadratic in the other. At a nonzero \(s\) the resonance has at most \(L\) definite gap pairs by the binary cubic difference divisor bound (applied to \(z^3+4\kappa z\)). For each such pair choose the upper head (\(n\) choices), then the true lower chord at its given nonzero gap and known cofactor (at most two). This costs \(Ln\) per level against the opposite \(U_s\).

For every fixed source \(E\), there are only \(L\) sources \(E'\) at its genuine level whose matrix is proportional to \(C_E\), whose gap pair is \((a',b')=\pm(a,b)\), or whose first column is \((a',B')=\pm(a,B)\). For proportional matrices the proportionality is \(\pm1\) since the determinant is \(s\ne0\); each fixed matrix has boundedly many actual raw lifts. For fixed gaps use the uniform nonzero binary norm
\[
 3(a m_1^2-b m_2^2)=4s-a^3+b^3-4\kappa(a-b)\ne0
\]
in the two actual integer midpoints, where nonzero is exactly the retained gate. The split case is a product of two nonzero integer factors after clearing; in the nonsplit quadratic field a nonzero element of the given norm has only \(L\) possible ideals, and bounded-height units within a given ideal contribute \(O(\log M)\), uniformly in quadratic degree. All heights here are polynomial in \(M\). For the fixed first column \((a,B)\), the lower actual cofactor \(B\) alone is a definite binary norm \(4(B-\kappa)=(u-v)^2+3(u+v)^2\), with \(L\) lower chords (the zero norm is isolated). For each lower gap \(b\) thus found, \(A_0=(s+bB)/a\) and the actual upper gap \(a\ne0\) leave at most two upper chords. Reflected signs are treated as the second fixed choice. This uses the complete first column, not an uncontrolled projection of a conic.

## 2. Two live arbitrary forecasts at one actual head

Fix a source pair \(E,E'\) at level \(s\) outside the three classes just priced, and fix the target's actual upper head \(x\). Abbreviate \(\lambda=\lambda_E(x),\lambda'=\lambda_{E'}(x)\). Then \(H=h^2-3xh+3x^2+\kappa\), a monic quadratic in \(h\). The two trace equalities read
\[
 \begin{split}
 bK+Bk&=aH+A_0h-\lambda,\\
 b'K+B'k&=a'H+A'_0h-\lambda'.
 \end{split}                                                        \tag{2}
\]
We show at most 16 true common targets at this one \(x\), uniformly in both forecasts.

If \(D=bB'-b'B=0\), subtract a compatible proportional multiple of the lower block. This leads to one nonzero polynomial of degree at most two in \(h\), unless \(a',A'_0\) scale by the same multiple, which makes the whole matrices proportional and is already excluded. Once \(h,y=x-h,H\) are known, the first trace and the true determinant give
\[
        B k^2-(aH+A_0h-\lambda)k+b(hH-s)=0.                          \tag{3}
\]
It gives at most two nonzero gaps \(k\), their exact lower cofactor \(K\) is then known, and each has at most two actual lower-chord lifts.

If \(D\ne0\), write (2) as
\[
        k=cH+d h+e,\qquad K=\widetilde c H+\widetilde d h+\widetilde e ,
\]
where only the constants \(e,\widetilde e\) can depend on the predicted values. The four leading coefficients are
\[
 c=\frac{ba'-b'a}{D},\quad
 \widetilde c=\frac{aB'-a'B}{D},\quad
 d=\frac{bA'_0-b'A_0}{D},\quad
 \widetilde d=\frac{A_0B'-A'_0B}{D}.
\]
The exact determinant requires \(kK=hH-s\). The resulting polynomial in \(h\) has degree four and nonzero leading coefficient whenever \(c\widetilde c\ne0\). Both cannot vanish since \(D\ne0\) and \(a,a'\) are nonzero. If \(c=0\), then \(\widetilde c=a/b=a'/b'\) and the cubic coefficient vanishes only if \(d\widetilde c=1\). The actual determinants give
\[
       D(d\widetilde c-1)=s(b/b'-b'/b),
\]
so that exceptional case forces \(b'=\pm b\) and \(a'=\pm a\) with the **same** sign. If \(\widetilde c=0\), similarly \(c=a/B=a'/B'\) and
\[
       D(\widetilde d c-1)=s(B'/B-B/B'),
\]
which forces the first columns equal up to the same sign. Both cases have already been priced among the \(L\) source neighbors. Thus there are at most four \(h\)'s on the whole remaining domain, regardless of \(\lambda,\lambda'\). The argument never uses the genus or torsion of either single-source quartic. The physical lift bounds of (3) then give the claimed uniform constant.

## 3. Weight ledger and consequence

For one prediction, on any exact \(s\) let \(e_s\) be the actual matched mass. Cauchy in the target with its original nonnegative weight gives
\[
 e_s^2\le U_s\sum_{E,E'} w_Ew_{E'}
  \sum_F w_F\,1_{\tau(E,F)=\lambda_E(x_F)}1_{\tau(E',F)=\lambda_{E'}(x_F)}
 \ll L U_s(nU_s^2+U_s^2).
\]
The good source pair has only \(O(1)\) common rows per each of the \(n\) genuine allowed heads. The bad source pair count is at most \(L U_s\) after weighting, and its true common mass is at most \(U_s\). Summing
\[
          \sum_s e_s\ll L\sqrt n\sum_s U_s^{3/2}\le L\sqrt{nWT}
\]
and splitting a \(J\)-menu by its index proves (1); the initial cuts were a single union, not repeated \(J\) times. In particular if an exact forecast of this type genuinely covers a proportion \(n^{-o(1)}\) of an original fixed-power excess, the resulting \(T\ll L J^2 n^5\) is inconsistent with it for subpower \(J\). The fifth root cannot be replaced by a sixth unknown head, and a modular forecast is not an exact forecast.

[Exact regression](../experiments/check_support_fifth_head_trace_codegree.py): the fixed-gap and fixed-column exceptional families, both nonzero polynomial degrees and proportional-lower-block case appear in actual dictionaries for \(\kappa=0,2,-3\). For sampled genuine source pairs it bins **all** actual targets by their genuine head and both traces, not a preselected one-variable forecast. This tests the uniform codegree independently of an elliptic-fibre theorem.

## 4. Affine diagonal pencils and rectangular-corner polynomial forecasts

The same bound (1), with constants depending also on a fixed degree bound, holds for the following larger class of genuine fifth-head tests. Put
\[
        d_1=A_0h-bK,\qquad d_2=aH-Bk .
\]
After \(E,x\) the source may choose **any nonzero affine equation** in \((d_1,d_2)\), with both coefficients allowed to vary arbitrarily. More generally, it may choose a nonzero polynomial \(P_{E,x}(d_1,d_2)\) of bounded degree for which the monomial \(d_1^r d_2^j\) has nonzero coefficient when \(r=\deg_{d_1}P,\ j=\deg_{d_2}P\). A nonzero constant never hits. In particular an arbitrary bilinear incidence is either affine or of this second type: it includes the test of any product or Möbius relation after the genuine fifth root is present. In particular, the diagonal/off-diagonal product ratio of \(\operatorname{adj}(C_E)C_F\) is \([d_1d_2:d_1d_2-s^2]\) and its exact forecast is a bilinear test, also at infinity. No bound is claimed for arbitrary higher-degree tests lacking this corner monomial. These enlarged forecasts again need no polynomial dependence on \(x\), and coefficients can be arbitrary real numbers.

We may also discard the zero **upper** cofactor, by the same \(Ln^5\) rule. The two fixed source directions
\[
                   \mathfrak S_E=\{a/B,\ b/A_0\}
\]
are nonzero, finite, and distinct because \(s\ne0\). For a fixed \(E\), at most \(L\) genuine \(E'\) at this level have overlapping direction sets. Indeed, to prescribe either projective column of an invertible integral \(C_{E'}\) with determinant \(s\), choose the primitive column representative: its actual multiplier divides \(s\) by the adjugate identity. At each such divisor the first (or second) actual column entries are fixed. A fixed opposite cofactor gives \(L\) chords by the definite norm, and the score determines the remaining cofactor, as in §1. Also at most \(L\) partners \(E'\) have \(a'b'=ab\): the nonzero product gives \(L\) signed gap pairs and each has \(L\) rows by the already screened norm. All these exceptional classes are independent of the target head and the forecasts.

**Two arbitrary affine tests.** For forecasts \(\alpha d_1+\beta d_2=\lambda\) with \(\alpha\beta\ne0\), use in (2) the scaled matrix
\[
             C_E^*=C_E\,\operatorname{diag}(\beta,\alpha),
               \qquad s_E^*=s\alpha\beta .
\]
Cramer's rule and the leading terms in §2 still hold; the target determinant is unchanged. If the new lower blocks are proportional, elimination is nonconstant in \(h\) unless the whole scaled matrices are proportional; in that event the original columns are projectively equal. If the lower blocks are independent, a vanishing \(h^4\) term and the disappearance of the \(h^3\) term force an already priced source class. Specifically \(c=0\) means \(a^{*\prime}/b^{*\prime}=a^*/b^*\). Cancellation of the cubic coefficient then gives
\[
        (b^*)^2 s_{E'}^*=(b^{*\prime})^2 s_E^*.
\]
Combining these two equalities and cancelling the nonzero scale coefficients and \(s\) gives \(a'b'=ab\). If \(\widetilde c=0\) one already has \(a'/B'=a/B\). Both coefficients cannot vanish. Thus outside the stated bad pairs the common target degree per \(x\) remains bounded.

For clarity, if one affine coefficient is zero, a one-port constraint fixes either \(K=(A_0/b)h+\mathrm{const}\) or \(k=(a/B)H+\mathrm{const}\). Two constraints of the same one-port type with unequal slopes fix \(h\) or \(H\) just by subtraction; equal slopes are projective-column coincidences. Two opposite one-port types yield a nontrivial determinant polynomial unless their two slopes have product one, which also means \(\mathfrak S_E\cap\mathfrak S_{E'}\ne\varnothing\). Substituting the known \(K\) into a genuinely two-port second equation gives \(k=(a'/B')H+\mathrm{affine}(h)\); the only cubic leading cancellation is the same opposite-port slope coincidence. Substituting the known \(k\) instead gives a nonzero \(H\)-coefficient in \(K\) unless \(a'/B'=a/B\), which is again a projective-column coincidence. This covers all zero coefficient cases. Determinant recovery at a fixed \(h\) or \(H\) is valid since all live \(h,k,H,K\) are nonzero.

**At least one corner test.** Fix an actual target head \(x\) as before. Work on the algebraic plane chart of \((h,k)\) with \(k\ne0\), writing \(H=h^2-3xh+3x^2+\kappa\), \(K=(hH-s)/k\), and clear denominators of the two polynomial forecasts. Neither resulting polynomial is identically zero on the chart. For example along \(h=u,k=u^3\) at infinity, \(d_1\sim A_0u\), \(d_2\sim-Bu^3\). A corner monomial then strictly dominates all other monomials; a nonzero affine test similarly has a unique nonconstant leading term.

Suppose a common curve component were not vertical in \(h\). Over \(\mathbb C\), take a place at which \(h\) has a pole of order \(d>0\), on the normalization of its projective completion. Write \(e\) for the pole order of \(k\) (possibly nonpositive). The formula for \(K\) gives its pole order \(3d-e\). If \(e<2d\), the \(K\)-term of \(d_1\) strictly dominates the \(h\)-term while the \(H\)-term of \(d_2\) strictly dominates \(k\). If \(e>2d\) the \(h\)-term and the \(k\)-term dominate respectively. In either case both \(d_1,d_2\) have poles, so a nonzero corner monomial is the **unique** leading pole of its polynomial, contradiction. Hence \(e=2d\); \(\mu=\lim k/H\) is nonzero finite and \(K/h\to1/\mu\). Unless \(\mu\in\mathfrak S_E\), still both \(d_1,d_2\) have poles, now of exact orders \(d,2d\). The corner test therefore forces \(\mu\in\mathfrak S_E\). The other forecast must likewise force \(\mu\in\mathfrak S_{E'}\): for another corner test use the same argument, and for an affine test the two possible noncancelled orders \(d,2d\) cannot cancel. This excludes a common nonvertical component for every good source pair.

The two cleared plane polynomials have bounded degrees. After setting aside the forbidden component \(k=0\) and their possible common vertical lines, Bézout now gives only a bounded number of common points. Even on a common vertical line \(h=h_0\), the integer upper chord is already fixed by \(x\), and the exact lower score \(hH-s\ne0\) reads only \(L\) actual lower chords by the true binary divisor bound. There are only boundedly many vertical lines. Hence in the enlarged version every good pair has \(L\) true common targets per actual \(x\), and the weighted argument of §3 is unchanged. No rational-curve point theorem, genericity of the forecasts, or substitution of native field points for integer chords is used.

[Exact check of the enlarged forecast](../experiments/check_support_fifth_head_diagonal_corner.py) verifies the one-port cases, the determinant-rescaled leading cancellation, and the distinct source slopes on actual same-score rosters. Sampled bilateral affine and corner predictions are chosen to hit actual targets, with arbitrary coefficients including zero one-port choices.
