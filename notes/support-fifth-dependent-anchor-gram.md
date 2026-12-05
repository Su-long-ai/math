# A true fixed global anchor pays arbitrary fifth-root baselines for an augmented hidden word

This is a positive count on the original eight physical roots. Its fifth root is genuinely known to the forecast, and may contribute an arbitrary (not algebraic, not short-range) baseline. The price is a nonconstant **actual** native fifth-root/anchor factor, with the anchor selected globally from \(A\). It does not pay arbitrary unanchored fifth-root forecasts, or establish the unrestricted eighth-moment bound.

## 1. Original stock and admissible adaptive names

Work on the existing fixed-cubic one-sign injective chart \(f(x)=x^3+\kappa x\), \(A\subset[-M,M]\), \(|A|=n\), carrying all its exact signed root coordinates, with \(L=M^{o(1)}\). Use any split of the eight physical positions into four \(P=(p_1,p_2,p_3,p_4)\) and four \(R=(v,X)\); here \(X\) consists of three actual roots, and \(v\) is the extra root visible to the forecast. The original equality is \(t(R)=t(P)\) with signs complementary. The original stock may have a nonnegative weight \(w(P,R)\le1\), zero unless the eight roots are distinct and satisfy this exact equality. Write \(T_*=\sum_{P,R}w(P,R)\le T=E_8(f(A))\).

Fix before choosing the anchor \(a\):
* any genuine nonzero signed integer/rational word \(W(P,v,X)\) of polynomial height (in particular any internal triangle word);
* any signed nonzero baseline \(b(P,v)\) depending arbitrarily on the actual **five** visible roots, with polynomial-height representatives;
* a nonempty native parity word \(F_P(a,v)\) in literal \(a-v,a+v,f(a)-f(v),f(a)+f(v)\), possibly chosen separately at each \(P\), but not separately at each \(v\).

Given \(a\), the allowed list \(\mathcal D_a(P)\) of at most \(J\) signed squareclasses at each \(P\) may be entirely adaptive, including to the prior choices and the value of \(a\). The prediction inspected is
\[
             [W(P,v,X)]
                  \in [b(P,v)F_P(a,v)]\,\mathcal D_a(P).
\tag{1}
\]
Names in this last list must only use the four \(P\) roots (and the global anchor). Thus the entire class forecast may have unrestricted fifth-root dependence from \(b\), not merely its total score. The same statement is true when retaining only the original physically allowed nonzero values and excluding \(a\) if it equals any of the eight roots. No postselected weight or denominator is inflated to preserve total mass.

There exists a single actual anchor \(a\in A\), simultaneously for all the menus at that anchor, for which the total accepted mass is
\[
                        \ll L\sqrt{J}\, n^{5/2}\sqrt{T_*}.
\tag{2}
\]
For a uniformly sampled \(a\), the same upper bound in expectation holds even when one chooses the menus after seeing \(a\), and a \(\ge1-n^{-\eta}\) fraction of anchors obey it with an additional factor \(n^\eta\); see §3. In particular (2) is power-small relative to an original thick stock \(T_*\ge n^{5+\delta}\) if \(J\le n^{\delta-\eta}\).

## 2. Actual comparison of two different fifth roots

For a fixed \(P\), any two physical completions \(R=(v,X),R'=(v',X')\) at its exact level can lie in the same adjusted class only if
\[
     [F_P(a,v)F_P(a,v')]
            =[W(P,v,X)W(P,v',X') b(P,v)b(P,v')].
\tag{3}
\]
The right side is fixed before varying \(a\), even for completely irregular \(b\) and \(W\). The implied class in (3), including its sign, has a polynomial-height representative.

Here is the native arithmetic. Use the invertible binary parity change from literal raw and cubic ports to
\[
        a-v,\quad a+v,\quad a^2+av+v^2+\kappa,\quad
                        a^2-av+v^2+\kappa .
\]
For all but \(O_\kappa(1)\) exceptional anchors \(v\) each block is squarefree with distinct geometric roots. For different \(v,v'\) outside these exceptions, the selected two blocks share no geometric roots: the opposite linear equality \(v=-v'\) is forbidden on the original chart; equality of quadratic roots with different signed parameters \(\beta,\gamma\) requires \(\beta^2+\beta\gamma+\gamma^2+\kappa=0\); and a raw root in another block satisfies the same positive-definite equation. Such pairs use only a fixed finite set of bounded parameters, which can be included in the exceptional \(v\)'s. Each block is nonempty. Their product (after parity reduction) consequently has at least two distinct simple roots, all in
\[
 \mathbb Q\big(\sqrt{-3v^2-4\kappa},\sqrt{-3(v')^2-4\kappa}\big)
\]
of degree at most four and polynomial discriminant height.

It follows that at most \(L\) actual \(a\in A\) solve (3). One may use the fixed-degree Evertse–Silverman bound with this bounded Galois 2-field (or a binary quadratic norm in degree 2). The required class 2-rank is \(O(1+\omega(\operatorname{disc}K))\) by the [Schreier proof and polynomial-height bound](https://github.com/Su-long-ai/math/blob/1f339727210bdb5fef623ce01517c7f9882a08e1/notes/support-four-visible-triangle-squareclass.md#1-global-populations-of-hidden-triple-classes). More generally the argument needs only two noncancelled simple factors with roots in one fixed-bounded-degree multiquadratic field, even if other factors do not split there: localize at the leading coefficient, discriminants and norms of the derivatives at these two roots. Their individual valuations are even outside those primes; 2-class rank, representative selection and the fixed nonzero quadratic norm apply exactly as in [the two-root comparison](https://github.com/Su-long-ai/math/blob/1f339727210bdb5fef623ce01517c7f9882a08e1/notes/support-four-visible-triangle-squareclass.md#4-structured-dependence-on-the-fifth-visible-subtotal). Common roots or other integral gates must be checked on the actual pair. Hence the theorem can also use any fixed-degree polynomial family in \(a\) whose ratio has this condition uniformly, except for a union of bounded-degree bad pairs in the **fifth-root** \(v,v'\) (each \(v\) has \(O(1)\) bad \(v'\)) and \(O(1)\) exceptional \(v\)'s, all allowed to depend on \(P\). For instance a common actual \(P\)-dependent rational shift of \(v\) in the four native generating factors has at most one extra antipodal rival per \(v\). Factors that are merely fixed in \(a\) do not give this gate.

## 3. Keep the true \(P\)-dependent weighted Gram

For each actual \(P\), put \(U_P=\sum_R w(P,R)\), \(U_{P,v}=\sum_{R\colon R_1=v} w(P,R)\). All signs and the exact level stay those of \(P\). The original nonzero binary divisor gate gives
\[
                         U_{P,v}\ll Ln,\qquad U_P\ll Ln^2 .
\]
Indeed expose one or respectively two roots, then the nonzero signed binary complement. If it were zero, it would require either an actual repeated root (opposite signs) or a zero/same-sign crossing excluded on the chart. There is no auxiliary sample of a missing root in these bounds.

For \(a,P\) use the frequency \(N_{a,P}(d)\) (with the original weights) of the adjusted word \([W b(P,v)F_P(a,v)]\), and let \(C_{a,P}=\sum_d N_{a,P}(d)^2\). Any legal adaptive menu hits at most \(\sqrt{J C_{a,P}}\). The equal-\(v\) comparisons cost \(\sum_v U_{P,v}^2\ll Ln U_P\), as do all bounded-degree bad pairs in \(v,v'\) and all pairs incident to their \(O(1)\) exceptional \(v\)'s. On all other pairs, (3) costs at most \(L\) actual \(a\)'s; the average over the same full \(A\) costs \((L/n)U_P^2\ll Ln U_P\). Thus
\[
                       \sum_P \mathbf E_{a\in A} C_{a,P}
                                  \ll Ln \sum_P U_P= LnT_* .
\tag{4}
\]
This is not \(\sum_{t,d} Q(t,d)^2\) with a choice of \(b\) varying illicitly across its rows: the \(P\)-dependent baseline was retained in each Gram. By Cauchy over the at most \(n^4\) true \(P\)'s, (4) proves (2), or its average version by Cauchy also over \(a\). Markov on (4) gives the advertised high-probability choice. Arbitrary upper masks can be applied to the final count; they are not used to increase the denominator or to choose a new reference per record.

A constant number of global anchors may be used in the augmented word if one variable anchor is genuinely active; condition on the other constant anchors and run the same argument. A finite list of such predetermined families can be treated simultaneously by summing (4). The baseline \(b\), or any factor built from the full records, must not depend on the active anchor: otherwise it can cancel \(F\) pointwise. Taking \(a\) in advance and tuning \(b\) to that specific value provides no valid conclusion.

[Exact regression](https://github.com/Su-long-ai/math/blob/8277509190b8f63b0590a38af150e5e1ef862908/experiments/support-fifth-dependent-anchor-gram.js) checks 375 true weighted-ledger columns, all 15 active parity words, 30,960 exact comparisons (23,520 different fifth roots) in pure and nonpure cubics. The true pure level \(-539\) on \(P=(15,12;9,17)\) contains \(R=(4,5;6,8),R'=(4,5;8,6)\) with fifth roots 8 and 6. With a deliberately adjusted fifth baseline of class \(14\) at 6 and class 1 at 8, their native raw-difference augmented classes coincide at actual \(a=3,11\), but not at almost all other admissible anchors in the test. The finite regression checks the physical weights and cancellation identity, not Evertse–Silverman.

No connection is asserted between this augmented upper bound and a positive lower for the unanchored internal triangle, or for any original old nonprincipal phase.