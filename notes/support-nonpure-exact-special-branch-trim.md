# Exact removal of every special non-pure rooted branch value

The [smooth non-pure switch note](support-nonpure-rooted-smooth-switch-branches.md) proves at least one finite nonspecial branch in each direction. Here is a stronger exact arithmetic version: at the original \(O_\eta(n^5M^\eta)\) eighth scale, **every** remaining branch value in either direction is finite and nonspecial. It uses no marked-prime congruence and no condition on the macro size of the actual anchor.

Keep that note's normalized, polynomial-height integers \(f(T)=T^3+\kappa T\), \(\kappa\ne0\), actual source \(X\), exact \(t=f(A)-f(B)-f(Y)+f(X)\ne0\), and actual moments \(H,C,D,Q\), so \(Q=2XH+C\), \((3X^2+\kappa)H+3XC+D=t\). The source equation is
\[
    G_b(r)=D r^3+3b C r^2+(3b^2+\kappa)H r=t .
\]
Take the already-paid genuinely smooth graph. Then both maps have degree three and are unramified over infinity. A finite \(b\) is a true branch value exactly when \(G_b(r)-t\) has a repeated root. All the following arguments are over characteristic zero.

## 1. A rooted fixed-divisor test in two exact moments

Retain the same actual source and define
\[
  L_*=2XH-H^2-Q=-(C+H^2)=-2(A-B)(A-Y)\ne0,\quad
  G_X^{\,\rm virt}(T)=f(X)-f(X-T)-t.
\]
As in the preceding note, \(\gcd(L_*,H)\mid2t\), and \(L_*\) divides the actual cross-gap product times \(2\). More explicitly, put
\[
 J(H,Q)=H^4+3Q^2+4\kappa H^2-4tH=12K
\]
with the nonzero true product \(K=(X-B)(X-Y)(A-B)(A-Y)\). From divisibility of \(J(H,Q)\), and \(Q\equiv2XH-H^2\bmod L_*\), we have
\[
 L_*\mid J(H,2XH-H^2)=4H\, G_X^{\,\rm virt}(H),
 \qquad L_*\mid 4H(H^3-D),
\]
the last because \(G_X^{\,\rm virt}(H)=H^3-D-3X(C+H^2)\). These divisibilities are on literal integer shapes.

For fixed \(X,L_*,t\), choose the two nonzero true gaps \(A-B,A-Y\) as signed divisor factors of \(-L_*/2\). Then the true value equation is a cubic of leading coefficient \(-1\) in \(A\), hence only \(M^{o(1)}\) actual completions. In particular any nonzero fixed \(c\) such that \(L_*\mid cH^j\) with fixed \(j\) gives a rooted \(M^{o(1)}\) bound, by \(L_*\mid c(2t)^j\).

## 2. The literal-source branch pays without a large-anchor assumption

At \(b=X\) there is always the literal root \(r=1\), and
\[
 G_X(r)-t=(r-1)\bigl(D r^2+(D+3XC)r+t\bigr).
\]
Thus \(b=X\) is a branch value only if either
\[
 3t-3XQ-2\kappa H=0,\qquad\text{or}\qquad
 (3X^2+\kappa)^2 H^2+2t(3X^2+\kappa)H-3t^2+12tXC=0 .
\]
The first is the derivative at the actual point; the second is the discriminant of the residual quadratic, so this includes a repeated point elsewhere in the literal fiber. Set \(Q_0=2XH-H^2\), i.e. \(C_0=-H^2\). With \(H\) replaced by an indeterminate \(T\), substituting these into the two respective tests gives polynomials of degree at most two and nonzero constant terms \(3t,-3t^2\). At an actual hit \(L_*\) divides the corresponding evaluated polynomial.

At this fixed exact \(t\), discard the \(M^{o(1)}\) anchors for which \(G_X^{\,\rm virt}\) is reducible over \(\mathbb Q\): its root is equivalent to an external rational root \(v\) with \(f(X)-f(v)=t\). Monicity makes \(v\) integral, and this fixed nonzero binary difference gives divisor-many \((X,v)\), including external roots. Each such \(X\) costs at most \(nM^{o(1)}\) rooted rows (choose one negative-role root, then complete an opposite-role pair by divisors or the off-diagonal definite norm). Thus this anchor removal costs \(nM^{o(1)}\) at fixed \(t\). For any remaining \(X\) each test polynomial is coprime to \(T G_X^{\,\rm virt}(T)\) by its degree and its nonzero constant. The ordinary integer resultant of those two fixed polynomials is nonzero, of polynomial height, and \(L_*\) divides a fixed multiple of it. By §1 this is a rooted \(M^{o(1)}\) count. The argument includes \(X=0\) if that anchor was retained; no division by \(X\) or coprimality with \(\kappa\) was used.

## 3. Zero and the two derivative-critical bases

Because \(t\ne0\), a repeated interpolation root \(r\) cannot be zero. Write \(q=1/r\).

* If \(b=0\), a repeated root of \(D r^3+\kappa Hr-t\) gives
  \(D=-tq^3/2,\ H=3tq/(2\kappa)\). Hence \(27t^2D+4\kappa^3H^3=0\). It follows from §1 that \(L_*\mid 4(27t^2+4\kappa^3)H^4\), since \((27t^2+4\kappa^3)H^3=27t^2(H^3-D)\). Except at the fixed levels \(27t^2+4\kappa^3=0\), the rooted test applies.
* If \(3b^2+\kappa=0\), then \(b\ne0\). The repeated root condition gives \(C=tq^2/b,\ D=-2tq^3\), both nonzero. In particular \(tD^2=4b^3 C^3\) and \(b^3\in\mathbb Q\). With \(b^2\in\mathbb Q^\times\), this forces \(b\in\mathbb Q\); the two irrational critical bases cannot occur at all. In the rational case \(b\) is actually integral for integral \(\kappa\), since a reduced denominator squared must divide \(3\). Using \(C\equiv-H^2\bmod L_*\) and \(L_*\mid4H(H^3-D)\) gives \(L_*\mid4(t+4b^3)H^7\): expand \(H^6-D^2=(H^3-D)(H^3+D)\) and \(H^6+C^3=(H^2+C)(H^4-H^2C+C^2)\). Hence the rooted bound holds unless \(t=-4b^3\), again a fixed level.

All excluded \(t\)'s form a bounded exact list for fixed \(\kappa\). Paying the entire pair collision at each such level costs only \(O_\eta(n^4M^\eta)\), via the usual unweighted \(n^2 M^{o(1)}\) row bound at fixed nonzero level. No claim about the prevalence of the branch on those exceptional levels is needed.

## 4. Transfer to the exact graph and pair scale

For each remaining level \(t\), the total of all exceptional oriented rows is \(nM^{o(1)}\), by at most \(n\) true source vertices, including the separate reducible-anchor cost. Reversal exchanges \(X,Y\) and \(A,B\) and negates \(t\); the proof applies literally again. If \(N_t\) is the total number of exact true rows at \(t\), \(\sum_t N_t\le n^4\). Multiplying \(nM^{o(1)}\) by these \(N_t\)'s gives \(n^5M^{o(1)}\) original pair collisions, plus the fixed-level \(n^4\) costs. On a genuine fixed-\(t\) superlinear graph at a retained level, this deletes only \(nM^{o(1)}\) edges. Thus all six ramification contributions at each remaining endpoint are at finite **nonspecial** values (values may repeat according to their actual local index). At a good native prime one may sometimes show zero or the critical bases impossible directly, but that is not a premise of this exact argument.

[Exact regression](../experiments/check_support_nonpure_special_branch_trim.py) checks the literal factorization, residual discriminant, and both special-root norm identities. This does not count the arbitrary profile list of cycles and does not close the scalar eighth.
