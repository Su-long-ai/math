# Absolute fifth-power receiver for arbitrary fifth-head forecasts of own chord monomials

**Unrestricted scalar eighth moment OPEN.** An exact lower gap, lower cofactor, or any fixed nonzero monomial of those two actual integer coordinates can be predicted as an arbitrary function of the complete first physical shore and a specified upper head of its partner. The total true matches cost \(M^{o(1)}n^5\), even for changing forecasts at every actual head. This is an **absolute** bound on this different family, compared with the [relative diagonal-forecast estimate](https://github.com/Su-long-ai/math/blob/78f3ac7b8f2a803da80b96fb5030f1b3b71af5a2/notes/support-fifth-head-adaptive-relative-trace.md); neither asserts that a short forecast menu is supplied on excess.

Fix a cubic \(f(z)=z^3+\kappa z\), an \(n\)-element integer palette of height \(M\), and \(L=M^{o(1)}\). A genuine target row \((x,y;u,w)\) has lower gap \(k=u-w\), cofactor \(K=u^2+uw+w^2+\kappa\), score \(g=kK=f(u)-f(w)\), and exact level \(s=f(x)-f(y)-g\). Let \(W=\sum_s U_s\le n^4\) count original rows. Clean \(s=0\) at \(Ln^4\), and all actual lower zero scores on either side at \(Ln^5\): for each \(s\ne0\) there are \(O(L)\) permissible exact upper chords and \(O(n)\) zero-score lower chords. The usual binary divisor bound gives \(U_s\ll Ln^2\) throughout. All estimates allow the original nonnegative weights \(\le1\) and any additional pair mask by domination.

For any fixed integers \(a,b\) not both zero, the exact observable is \(R=K^a k^b\in\mathbb Q^\times\). Starting from the original first row and the true upper target head \(x\), any one nominated \(R\) (or a \(J\)-value menu) yields at most \(L n^5\) (resp. \(LJ n^5\)) actual matches across the original scalar equation. There is no bound on the forecast function's degree or its dependence on those five inputs. A finite palette of actual recuts and exponent choices can be dispatched separately. In particular this includes any fixed monomial in the two real coordinates \((g,k)\), since \(g=kK\).

## 1. A nonzero score difference plus a shared monomial recovers both true lower chords

For any given nonzero integer \(\Delta\), at most \(L\) ordered pairs of actual lower chords with both scores nonzero satisfy
\[
                  g-g'=\Delta,\qquad K^a k^b=(K')^a(k')^b,           \tag{1}
\]
**without** being given their common monomial value.

* **Gap alone** (\(a=0\)). Equality forces \(|k|=|k'|\) and \(k\mid\Delta\). At equal signed gaps, writing \(u,u'\) for the actual lower heads gives the exact factorization \(\Delta=3k(u-u')(u+u'-k)\). For each divisor \(k\), choose the remaining factors and recover both heads. At opposite signed gaps \(k'=-k\), \(\Delta/k=K+K'\). With the real integer lower midpoints \(m=u+w,m'=u'+w'\) this gives
\[
                       3(m^2+(m')^2)
                           =4\Delta/k-2k^2-8\kappa .
\]
The definite Gaussian norm has \(L\) representations (the zero case is isolated), and the two signed gaps fix the actual endpoints.
* **Cofactor alone** (\(b=0\)). Equality forces \(K'=\pm K\), so \(K\mid\Delta\). For each signed divisor \(K\), the individual definite binary norm \(4(K-\kappa)=k^2+3(u+w)^2\) gives \(L\) actual lower chords, likewise for \(K'\).
* **Same-sign nonzero exponents.** Invert if needed to make them positive and let \(a_0,b_0\) be their coprime reduction. The same elementary valuation comparison now gives \((|k|,|k'|)=(d r^{a_0},d t^{a_0})\) and \((|K|,|K'|)=(e t^{b_0},e r^{b_0})\) with coprime positive \(r,t\). The nonzero difference \(\Delta=de(\epsilon r^{a_0}t^{b_0}-\epsilon' t^{a_0}r^{b_0})\) is divisible by \(de\,r^{\min(a_0,b_0)}t^{\min(a_0,b_0)}\). Thus all \(d,e,r,t\) can be read from divisors and give bounded lifts. Alternatively, for a fixed nominated \(R\), each actual gap and cofactor divides this nonzero integer, which already pays the whole theorem in this sign case.
* **Opposite-sign exponents.** Invert if necessary, and write the equality as \(K^A/k^B=(K')^A/(k')^B\) for \(A,B>0\). Set \(a_0=A/(A,B), b_0=B/(A,B)\). By comparing valuations for the positive absolute values and using coprimality, the two gap/cofactor pairs take the form
\[
       (|k|,|k'|)=(d r^{a_0},d t^{a_0}),\qquad
       (|K|,|K'|)=(e r^{b_0},e t^{b_0})
\]
with positive integers \(d,e,r,t\), \((r,t)=1\). Thus
\[
                    \Delta=de(\epsilon r^{a_0+b_0}
                                      -\epsilon' t^{a_0+b_0})
\]
for the actual two score signs. Choose \(d,e\) from the divisors of \(\Delta\); the remaining equation has fixed nonzero right side and exponent \(m=a_0+b_0\ge2\). For a difference choose the signed divisor \(r-t\), then solve the resulting nonconstant polynomial of degree at most \(m-1\). For a sum with odd \(m\), choose \(r+t\) and solve in the same way (its coefficient of degree \(m-1\) after replacement is nonzero since \(r+t>0\)). For an even sum, use the Gaussian norm \((r^{m/2})^2+(t^{m/2})^2\). The signs of \(k,K,k',K'\) are only finitely many. The recovered ordinary gaps and cofactors each have boundedly many actual raw lifts.

The estimates are even for an ambient integer interval of height \(M\), hence also for the actual sparse palette. No assumption about interval energy or uniqueness of the forecast is used. The same-sign exponent case can also be paid directly at the nominated value.

## 2. Sum the actual recollisions before counting the first shore

For a real \((s,x,R)\) bin group its target rows by the distinct exact tail scores \(f(y)\), not by a speculative pair representation. At one fixed tail score there are at most three actual \(y\)'s and \(L\) lower chords, since their required lower score \(g\ne0\) is exact. If a bin has \(m\) distinct tail scores, its total row count is at most \(L m\), hence bounded by \(L\) plus \(L\) times the number of its true ordered off-diagonal row pairs with distinct tail scores. This deals also with possible equal-score different roots for noninjective \(f\) at finitely many small inputs.

Across **all** original levels, heads and marks, these off-diagonal recollisions cost \(Ln^3\). Expose the two actual tails \(y,y'\) first; this fixes the nonzero exact difference \(\Delta=f(y')-f(y)\). By §1 the two real lower chords can be chosen in only \(L\) ways. Choose the actual common \(x\) from \(A\); now all the roots are known and so are the real level and the attained mark. In particular nothing is multiplied by a free exact \(s\) or a freely nominated value. This count covers arbitrary forecast choices because it bounds the whole true recollision union.

At each \(s\), for each source and each head \(x\), the number of hits of its one forecast is bounded by the largest actual \((s,x,R)\) bin. From the preceding charge, the total on the original source-target pairs is at most
\[
                Ln W+L(\max_s U_s)\,n^3\ll L n^5 .
\]
If \(a,b\) have the same nonzero sign, the direct per-head \(L\) receiver in §1 gives just \(LnW\). Splitting the menu proves the \(J\)-version. This argument is not a fixed-\(s,x,R\) pointwise subpower estimate: e.g. for pure cubes the target mark \(K/k^2=7\) contains all lower chords \((2j,j)\) and can have genuine same-head same-level companions. It is the original global recollision cost that permits the unrestricted fifth-head function.

[Exact executable check](../experiments/check_support_fifth_head_own_monomial.py): checks all sign/exponent cases of the lower-chord recollision identities, plus two true pure-cube same-head partners on one exact nonzero level with \(K/k^2=7\) and a separate genuine disjoint opposite source. It is not a forecast supply on the unrestricted excess.
