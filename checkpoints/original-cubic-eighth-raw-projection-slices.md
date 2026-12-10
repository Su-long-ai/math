# Raw affine slices of an arbitrary cubic eighth moment, and adaptive projective-gap forecasts

**Unrestricted \(T_8\ll M^\epsilon n^5\) remains open.** This is an upper directly on the undilated scalar moment, without a dominant-band, compactness, or prime hypothesis. Let \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n\), \(f\) any fixed integer cubic, \(F=\sum_{x\in A}e(f(x)\theta)\), \(T=\int|F|^8\), \(L=M^{o(1)}\). For any real \(\lambda\ne0\), including negative or very large slopes,
\[
    T \le L n^4 |A-\lambda A| . \tag{1}
\]
In particular for a true raw alphabet with \(|A-A|\) **or** \(|A+A|\le Kn\), the original eighth moment is at most \(LKn^5\), at every amplitude. This need not confine \(A\) to any short ordinary interval. For example, subsets of fixed positive relative density in a fixed-rank raw GAP need not have small diameter but have \(|A-A|\ll_r n\). This is a statement about raw inputs, not a small-doubling container of cubic outputs.

**Stronger vector inequality.** Write \(B_h=\sum_{x-\lambda y=h}w_{x,y} e((f(x)-f(y))\theta)\) with arbitrary complex weights satisfying \(|w_{x,y}|\le1\). Then
\[
       \sum_h\int |F|^4 |B_h|^2\le Ln^4. \tag{2}
\]
Over any \(J\) actual projection labels, the original eighth count with the two tested chords restricted to those labels and the four other roots unrestricted is \(\le LJn^4\), by Cauchy. For the full alphabet, \(\sum B_h=|F|^2\) at unit weights, giving (1). Quadratic and multiplicative projections are distinguished below.

**Accounting.** Pass by the fixed integer-affine change to the depressed cubic \(g(u)=u^3+\kappa u\) on the actual affine raw lattice (the score rescaling only rescales the integer equality and Haar). A raw affine label changes by scaling/translation, with its equality preserved. In the expansion of (2) the other four roots have signed score \(s\), of mass \(r_4(s)\); \(\sum_s r_4(s)=n^4\) and \(\sup_s r_4(s)\le T_4\le Ln^2\). The last inequality follows from the fixed-nonzero-difference divisor bound and \(r_0\le3n\). For the two equal-label chords write \(j=x-x'\), \(k=y-y'\), \(X=x+x'\), \(Y=y+y'\), giving \(j=\lambda k\). The tested residual is \(s=g(x)-g(y)-g(x')+g(y')\); signs of the opposite residual do not affect counts. The \(s=0\) tuples number at most \(T_4\) before the label constraint and thus cost \(Ln^4\). When \(j=0\) or \(k=0\), both are zero and \(s=0\). Any nontrivial equality thus forces \(\lambda=a/b\) in lowest terms with nonzero signed \(a,b\) of size \(O_f(M)\), and \(j=a t,\ k=b t\). The exact identity is
\[
       4s=t[(a^3-b^3)t^2+4\kappa(a-b)+3(aX^2-bY^2)] .
\]
For \(s\ne0\) and fixed \(\lambda\), the signed \(t\) divides \(4s\). When \(aX^2-bY^2\ne0\) its value is now fixed. This binary quadratic norm has at most \(L\) actual polynomial-height representations, uniformly in all the coefficients: multiply by \(a\), clear the square part of \(ab\), count divisors if split and otherwise principal ideals dividing the fixed nonzero norm and the logarithmically many admissible unit powers as in the [quadratic norm proof](original-cubic-intensity-prime-square-bessel.md). Thus all regular same-label tuples on a nonzero fixed residual cost \(L\), not \(L\) per shift \(h\).

The zero-norm cases can be discharged globally even **across all slopes at once**, since they imply \(jX^2=kY^2\). At \(jX^2\ne0\), fixing the first true pair \((x,x')\) leaves at most \(L\) choices for the divisor \(k\) and its genuine midpoint \(Y\). If \(j,k\ne0\) and \(X=0\), then \(Y=0\); these two reflected pairs have altogether at most \(n^2\) choices. Summing their opposite completions at price \(Ln^2\) gives at most \(Ln^4\). The proof applies to complex weights by positive majorization at expansion. This proves (2).

**After the entire opposite quartet is seen.** Predict any menu of \(J\) nonzero real ratios for the right raw gaps \(j/k\); this prediction may use the full ordered left four roots and change with each such quartet. On nonzero gaps and nonzero \(s\), the regular cost is \(L\) per such prediction per quartet, and the global exception just proved is unchanged even by adversarial predictions. Thus the total kept records are
\[
                         \le Ln^4(1+J).
\]
The \(s=0\) component, if included, is at most \(Ln^4\) by the scalar fourth-moment bound. Individual zero-gap equalities are not covered by an undefined ratio; their unrestricted contribution to all octets is \(O(nT_6)\le Ln^2\sqrt T\), negligible in any fixed excess. Hence an alleged \(T\ge n^{5+\delta}\) cannot be explained by \(n^{1+\delta-\epsilon}\) such adaptive directions per original opposite quartet in the polynomial critical shell. A true raw-gap ratio is not a finite-field direction.

**Robust variant.** The projections need not exhaust every pair. If a union of systems \((\lambda_i,H_i)\) covers all but \(B\) true ordered pairs, assign every covered pair to one system. Apply (2) with its assigned mask and Minkowski; the uncovered pair polynomial is pointwise at most \(B\), so its contribution to \(\||F|^2\sum B_h\|_2\) is \(\le LB n\). Thus
\[
      T^{1/2}\le L\big(n^2\sum_i\sqrt{|H_i|} + nB\big).
\]
For instance \(O(1)\) real projections with \(O(n)\) labels each and \(O(n^{3/2})\) missed true ordered chords suffice for the full desired \(Ln^5\) bound on that input. Conversely, the current general argument does not produce such a cover.

**One named chord, without changing which octets are counted.** For a single menu \(H\) of \(J\) affine projection labels let \(B_H\) have coefficient 1 at chosen true chords with label in \(H\). Then \(\int |F|^6 B_H\) is precisely the number of original octets with just that one indicated chord selected. Its absolute square is at most \(T\int |F|^4|B_H|^2\le LTn^4J\), by (2). Hence a menu with \(J\le n^{1+\delta-\epsilon}\) cannot carry a fixed fraction of original octets if \(T\ge n^{5+\delta}\). This conclusion also holds with just those subchords within the named labels that are desired. For example, the number of labels of multiplicity at least \(n^{1-\delta+\epsilon}\) in the actual alphabet is at most \(n^{1+\delta-\epsilon}\); the alleged full excess must use low-multiplicity labels on each of its finitely many indicated chords. No uniformity of all raw roots was assumed.

**The same menu price with the entire *opposite original quartet* available.** This stronger assertion is about one marked chord, not the ratio of two crossed gaps used in the earlier adaptive result. Let \(A_t\) count ordered pairs of true chords with sum \(t\), let \(A_{t,h}\) be that count with the named first chord in a fixed raw-projection label \(h\). Then \(T=\sum_t A_t^2\) and (2) says exactly
\[
                  \sum_{t,h}A_{t,h}^2\le Ln^4.
\]
Each actual ordered opposite quartet \(E\) with total \(t\) can now choose its own \(J\) labels. Its number of permitted right quartets is at most \(\sqrt{J\sum_h A_{t,h}^2}\). Sum over the \(A_t\) choices and apply Cauchy in \(t\): the full original octet price is still \(\le L\sqrt{J T}\,n^2\). Source-dependent choices are permitted because only the fixed squared cell counts are used on the right. If there are \(s_0\) possible slope charts and the source also chooses a chart, union of the squared cell bounds costs a factor \(\sqrt{s_0}\), not a free slope change.

If each side really makes its own prediction using its entire quartet, and both must be right, there is a bound independent of \(T\). Use any fixed valid projection chart on either shore, not necessarily the same; menu sizes \(J,K\). For fixed \(t\) define \(x_{gh}\) as the number of first-shore quartets in cell \(g\) which allow second-shore label \(h\), and \(y_{hg}\) inversely. The actual mutual matches number at most \(\sum_{g,h}x_{gh}y_{hg}\). Since \(x_{gh}\le A_{t,g}\), \(\sum_h x_{gh}\le J A_{t,g}\), and similarly on the second shore, two Cauchy inequalities give the exact four-against-four upper
\[
                \#\text{mutually accepted octets}\le Ln^4\sqrt{JK}.
\]
In particular actual mutual \(O(n)\)-label menus would close the desired bound on the records they really cover; they have not been supplied for the unrestricted population. No independent sampling or fictional cross-edge appears in this count.

**Two multiplicative charts and an important limitation.** On the inflection-centered raw lattice \(U=3aA+b\), \(g(u)=u^3+\kappa u\), work first away from 0. If the label on \((u,v)\) is the ratio \(u/v\), two equal labels have \((u,v)=(a_0 t,b_0 t), (u',v')=(a_0 w,b_0 w)\) with \((a_0,b_0)\) coprime, signs fixed. Their true difference of chord scores is
\[
 s=(a_0-b_0)(t-w)\big[(a_0^2+a_0b_0+b_0^2)(t^2+tw+w^2)+\kappa\big].
\]
For the product label \(uv=u'v'\), parameterize \(u=a_0 t,u'=b_0 t,v=b_0 w,v'=a_0 w\); now the factors are \(a_0-b_0,\ t+w,\ (a_0^2+a_0b_0+b_0^2)(t^2-tw+w^2)+\kappa\). For any nonzero \(s\), the first two signed factors are divisors. The product of two positive integer Eisenstein norms is fixed and nonzero, so its factor pairs and all their signed primitive representations number \(L\). The whole nonzero fibre costs \(L\), with no remaining affine zero-norm arm. The \(s=0\) stock costs \(Ln^4\) as before. Pairs touching the single zero input can be isolated as separate charts: the restricted chord polynomial factors into one exponential times \(F\) or its conjugate, and its cost in (2) is \(O(T_6)\le Ln^4\). For the literal product-zero label take their sum with the common zero pair counted only once; boundedly many terms cost a constant. Thus one- and two-shore adaptive menu bounds apply also to these charts. Do **not** advertise \(|UU|\ll n\) as a substantive new critical-shell input family: nonzero integer products have subpower divisor multiplicity, so \(|UU|\ge n^2/L\), and the same for the ratio set by multiplicative energy. It is the actual conditional counting bound on specified projections that is useful.

[Independent true linear and multiplicative regression](https://github.com/Su-long-ai/math/actions/runs/48561152051): 659,966 linear comparisons, 35,112 ratio and 35,502 product nonzero comparisons, with split-null and nonsplit-null records retained. [Independent projected-Hua and menu check](https://github.com/Su-long-ai/math/actions/runs/48561152494) compares three evaluations on actual roots including nonmonic cubics.

**Literature boundary.** [Hughes–Wooley, §4, Theorem 4.1](https://arxiv.org/pdf/1911.12262) and [Henry Shin, Lemma 5.7, equations (94)–(99)](https://arxiv.org/pdf/2609.01690) provide the relevant foliation background: the latter proves the moving-coefficient estimate \(N\,|E|^4\Delta_3(O_C(N^3))\) for \(x^3+\ell x\), \(|x|\le CN,\ |\ell|\le CN^2\), via the ordinary unweighted parallelogram factorization. Its leading factor is the height \(N\), not \(|E|\). The same factorization explains why raw difference/sum supports, rather than all possible height labels, are enough in the elementary untilted case here. The independent nonzero real tilt, two-sided preimage forecasts, original-quartet-dependent menus, and distinct nonlinear chart conditions should not be confused with the published undirected height bound; nor is an assertion of priority claimed.
