# Raw recut valuation majorities read the unknown ordinary sum from twelve actual classes

**Main unrestricted scalar \(E_8\) OPEN.** This is an exact fifth-power receiver from actual raw recut words. It does not assume the unknown ordinary sum, does not invoke the CM surrogate abscissae as arbitrary tables, and does not produce short class forecasts. The two sign configurations use the same physical roots and the one supplied true raw head.

## 1. Genuine pairings, valuation majorities and the early exception

Use signed raw roots \(a,b,c,d\), their actual \(s=\sum f(a_i)\) with \(f(Z)=Z^3+\kappa Z\), and \(r=a+b+c+d\). For the three usual pairings write \(N_i\) for the actual curvature numerators and \(U_i\) for their two raw cofactors added together, as in the [same-prime raw recut receiver](https://github.com/Su-long-ai/math/blob/c8f880e15b174d17ab558ee0b1c15c2d02ae8eb8/notes/support-same-paid-prime-two-native-raw-recuts.md#1-raw-recut-identities-and-a-uniform-finite-receiver). The actual six words are
\[
             B_i=s-N_i=rU_i,\qquad \Delta_{ij}=N_i-N_j\quad(1\le i<j\le3).
\]
Up to a sign, the three \(\Delta_{ij}/r\) are the products of the two raw differences of the three perfect matchings of the four signed slots. For example, for \(ab|cd\) versus \(ac|bd\) this product is \((a-d)(b-c)\). This is an integer identity after literal division by the nonzero \(r\), not a reconstruction from unrelated curvature values.

Fix a prime \(\ell\) and take classes modulo \(\ell\)-th powers (\(\ell=2\) gives signed squareclasses). At each rational prime \(p\), form the two majority residues modulo \(\ell\) from the three valuations of the \(\Delta\)'s and the three valuations of the \(B\)'s. A majority has its usual meaning of an entry occurring at least twice; if none exists output zero. The operative value is the common residue when the two majority outputs agree, and zero otherwise. Outside the primes of the following **early** polynomial-height integer it equals \(v_p(r)\bmod\ell\):
\[
\begin{split}
{\cal E}(s,a)=6&(s+24a^3)(9s-8a^3)(s-18a^3-6\kappa a)\\
&\cdot\operatorname{Res}_{H}(4H^2+2aH+a^2+\kappa,\ s-18H^3-6\kappa H)\\
&\cdot\operatorname{Res}_{J}(J^2-aJ+2a^2+2\kappa,\ s-3f(a)-f(J))\\
&\cdot\operatorname{Res}_{H}(2H^2-aH+a^2+2\kappa,\ s-f(a)-3f(H)).
\end{split}                                                        \tag{1}
\]
All its factors, for fixed \(a\), have finitely many roots in \(s\) with uniformly bounded count. In the resultant factors this follows from the fixed nonzero quadratic leading coefficient and the fact that the second polynomial is monic in \(s\). The exact-zero early cases therefore cost \(Ln^4\) original pairs: for each \(a\) only \(O(1)\) scores, at most \(Ln\) same-score rows with that head (choose one more real signed root to leave a binary difference), and at most \(Ln^2\) whole opposite rows at the score. The latter binary count includes its one possible zero-score degeneracy. This exception treatment does not borrow an unverified all-scores estimate.

Here is the prime-by-prime proof; take \(p>3\) outside (1). If there is no triple raw alias at \(p\), at most one of the three perfect-matchings' products is divisible by \(p\): a single repeated pair, or two disjoint repeated pairs, lies in just one perfect matching. If \(p\mid r\), a triple alias \(h,h,h,j\) would have \(j=-3h\) and \(s=-24h^3\). The known signed \(a\) is either \(h\) or \(-3h\), so one of the first two early factors would vanish. Thus the \(\Delta\)-majority is \(v_p(r)\bmod\ell\) on this branch.

Still when \(p\mid r\), two of the \(U_i\)'s cannot be zero modulo \(p\) on the prescribed chart. Indeed their difference is a signed perfect-matching product, so their simultaneous zero gives a repeated pair \(h,h\); write the other two roots \(b_1,c_1\), with \(b_1+c_1=-2h\). The two pairings in question place one copy of \(h\) on each chord. Their cofactor sum is
\[
            6h^2+(b_1-c_1)^2/2+2\kappa,
 \qquad     s=-3h(b_1-c_1)^2/2 .
\]
Thus a zero cofactor sum gives \(s=18h^3+6\kappa h\). If \(a=h\) this is the third early factor. Otherwise \(a=b_1\) or \(c_1\), so \(4h^2+2ah+a^2+\kappa=0\), giving the next early resultant. Consequently the \(B\)-majority also equals \(v_p(r)\bmod\ell\), with no assumption on the depth \(v_p(r)\).

If \(p\nmid r\) and there is no triple alias, the \(\Delta\)-majority is zero. In a triple alias \(h,h,h,j\), all \(U_i\) agree modulo \(p\), equal to \(2h^2-hj+j^2+2\kappa\). If this is zero, use \(s=3f(h)+f(j)\); according as \(a=h\) or \(a=j\), one of the last two early resultants would vanish. Otherwise all \(B_i\)'s are units, so the \(B\)-majority is zero. This disposes of potential false positives from actual raw collision primes without assuming that all primes dividing a realized word are clean. In all cases the common-residue rule is correct outside the known support.

Thus the exact **six** classes give at most \(L=M^{o(1)}\) possible \(\ell\)-power classes of \(r\): outside the early support their prime valuations modulo \(\ell\) are uniquely recovered, and over its \(O(\log M/\log\log M)\) prime divisors only \(\ell^{\omega({\cal E})}\) choices are possible, with the possible sign. Both the actual \(r\) and the early support are of polynomial height. No late integer value of \(N_i\), hidden prime-name vector, or arbitrary auxiliary label is used in that receiver beyond the stated class inputs.

## 2. One reflected actual head, the same remaining physical roots

Reflect the *known signed slot* \(a\mapsto -a\). This is the actual differently signed cubic sum \(s'=s-2f(a)\), with ordinary sum \(r'=r-2a\). Both \(s'\) and \(-a\) are early; the remaining three actual physical roots do not change. Apply the same six words and (1) to this configuration. The added exact early exceptional cases cost \(Ln^4\) by the same reasoning (fixed \(a\) gives finitely many original \(s\)). A zero original or reflected ordinary sum already gives the exact \(r\) (zero or \(2a\)), without class inputs. Exact \(\Delta=0\) otherwise would repeat underlying raw roots in distinct slots, excluded on the signed-private stock; exact \(B_i=0\) with nonzero \(r\) makes the positive definite raw binary norm sum equal \(-2\kappa\), hence bounded roots for a fixed \(\kappa\). It does not create an unbudgeted high-height family.

After fixing one of the \(L\) joint class choices of \(r,r-2a\), write \(r=d_1 R^\ell\), \(r-2a=d_2 V^\ell\) with signed power-free integer representatives. They satisfy
\[
                              d_1 R^\ell-d_2 V^\ell=2a\ne0 .        \tag{2}
\]
Here \(a\) is the one true supplied nonzero signed raw head. For \(\ell=2\) use an ordinary fixed-nonzero quadratic norm. For fixed prime \(\ell\) use the norm of \(d_1 R-\theta V\), \(\theta^\ell=d_1^{\ell-1}d_2\), if irreducible. Its norm equals \(2a\,d_1^{\ell-1}\); the number of ideals is subpower in their fixed polynomial-height norm, and bounded-height generators differ by units in a fixed-degree logarithmic lattice of uniformly separated non-torsion points. Thus there are \(L\) choices. If the binomial is reducible at prime \(\ell\) the radicand is a rational \(\ell\)-th power (raise a rational product of \(0<j<\ell\) roots to power \(\ell\), then use \((j,\ell)=1\)), and difference-of-powers factorization or its split quadratic form gives the same divisor bound. These arguments do not require a class-group \(\ell\)-rank bound.

An exact \(r\) and the known \(s,a\) read all three true other signed slots at \(L\), since
\[
        3(b+c)(b+d)(c+d)=f(r-a)-s+f(a)
\]
is nonzero on signed-private raw tuples; a zero factor would cancel two physical roots. The three pair sums are then signed divisors, and recover the roots linearly. The \(a=0\) branch of a depressed cubic (if present) already costs \(Ln^5\) by fixing the opposite row, choosing one more actual root and using its binary difference; it can be omitted on a super-fifth stock.

In particular, an **absolute** prediction of these twelve exact classes from five actual original roots costs at most \(Ln^5\) total: the four complete opposite roots determine the true score, and the specified fifth signed head supplies \(a\). Per such prefix this receiver has only \(L\) true missing triples. It is stable under any discrepancies supported on an additional fixed polynomial-height integer read from the same visible roots, by enumerating those prime class residues. It does not treat an arbitrary hidden-row multiplicative correction as an already known class, and it does not give a positive supply of these forecasts. The raw ordinary sum has genuinely been removed from the **terminal input**; the remaining issue is a substantially cheaper joint class or residue supplier on the original excess.

[Regression](../experiments/check_support_raw_reflected_class_majority.js) checks exact original and reflected integer rows, all early modular alias cases, and the valuation output modulo \(2,3,5\), not merely generic rational coordinates.
