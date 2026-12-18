# One-shore prefix windows in the true nonzero difference count

18 December 2026 UTC. **A paid subregion relative to the
frozen energy envelope.** Only one shore's two genuine
factor marks are restricted. The other shore retains the
whole real smooth inventory. Neither the original words
nor the surviving large differences are replaced by
congruence-only comparisons.

Fix the original cutoff \(y\le C_0(\log V)^{3/2}\), and
take \(H\) at a fixed polynomial height in \(V\).
Write \(r_H(k)\) for the true ordered difference count
and \(E(H)=\sum_k r_H(k)^2\). Consider actual words
\[
                  x-z=x'-z',\qquad k=x-x'=z-z'\ne0.
\]
The estimate also bounds positive subsets such as the
[cross-coprime words](polylog-friable-energy-cross-coprime-reduction.md).
On one shore write \(x=a u,\ x'=a' u'\), with actual
smooth \(a\asymp A,\ a'\asymp B\), and actual smooth
cofactors \(u\le H/a,\ u'\le H/a'\).
The marks may be canonical prime-factor prefixes; a
positive cover by real factorizations also suffices.
Ranges or upper endpoints changed by factors \(H^{o(1)}\)
can be covered with the usual subpower loss.

For each actual \(a\), specify an interval \(I(a)\) of
length at most \(L\), and restrict \(a'\) to this interval.
The center may depend arbitrarily on \(a\), but the menu
must be specified independently of \(u,u',k\) and of
the other shore. With these hypotheses the count is at most
\[
          H^{1/3+o(1)}\sqrt{E(H)}\,
          (1+L)^{1/3}\left(\frac{A}{B}
                                    +\frac{H}{B^2}\right)^{1/6}.
                                                               \tag{1}
\]

## 1. A genuine single-shore gap inventory

Let \(s(k)\) count the marked first-shore pairs in the
stated window with their literal nonzero difference \(k\).
For fixed \(k\ne0\), choose \(g=\gcd(a,a')\) among the
actual divisors of \(|k|\). There are \(H^{o(1)}\) choices,
and \(g\) is smooth and at most \(O(\min(A,B))\).
The actual \(a/g\)'s cost \((A/g)^{1/3}H^{o(1)}\).
For fixed \(a\), the actual \(a'/g\) lie in a
translated interval of length \(L/g\), costing
\((1+L/g)^{1/3}H^{o(1)}\) by the true smooth
short-interval cap. For fixed \(a,a'\) the equation
\[
               (a/g)u-(a'/g)u'=k/g
\]
fixes one residue for the actual \(u'\bmod a/g\).
This only uses \(\gcd(a/g,a'/g)=1\); the resulting residue
need not be a unit. Its genuine interval of height \(H/B\)
has \(O(1+Hg/(AB))\) consecutive progression indices.
Apply the [true smooth AP cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved),
which includes the nonunit case by dividing the fixed
gcd of residue and modulus. The other cofactor is forced
and checked in the actual inventory.

The cube of the product of the three elementary counts
satisfies
\[
       (A/g)(1+L/g)(1+Hg/(AB))
                       \le A(1+L)(1+H/(AB)).
\]
In particular no short-progression saturation term is
dropped when \(AB>H\) or \(g>L\). Consequently
\[
  \sup_{k\ne0}s(k)\ll H^{o(1)}
                  [A(1+L)(1+H/(AB))]^{1/3}.                \tag{2}
\]
For the first mass instead choose \(a\), then the actual
\(a'\) in \(I(a)\), then both true cofactors. This gives
\[
     \sum_{k\ne0}s(k)\ll H^{2/3+o(1)}
                                ((1+L)/B)^{1/3}.           \tag{3}
\]
The independence of the prescribed \(I(a)\) from the
hidden difference is needed here. Combining (2) and (3)
bounds the squared norm of this positive one-shore
inventory. The original count is at most the real sum
\(\sum_{k\ne0}s(k)r_H(k)\); Cauchy gives (1).
The transposition to \(k\) is an exact equality of
the physical differences. In particular it does not
discard the original equality at \(h=x-z=x'-z'\).
If also counting \(k=0\), that original energy diagonal
is the usual \(N_H^2\) (before any artificial mark
multiplicity). No divisor bound at zero has been used.

The same proof allows a preassigned finite list of
at most \(M\) actual \(a'\)'s per \(a\), substituting
\(M\) for \((1+L)^{1/3}\) in (1). Likewise, for a
preassigned genuine arithmetic progression of at most
\(J\) consecutive indices per \(a\), one can use \(J^{1/3}\):
intersect with \(g\mid a'\) and divide by \(g\), leaving
a genuine progression with at most \(J\) indices.
For a union of windows the factors \((1+L_i)^{1/3}\)
must be summed. Arbitrarily covering the entire \(a'\)
range does not retain the one-window bound.

## 2. Strict envelope margins, including unequal prefix heights

Use the same frozen \(E(H)\le {\cal K}H^\beta\) with
\({\cal K}\ge1\) and \(\beta<3/4\) close to \(3/4\).
For \(A=H^\alpha,B=H^{\alpha'},1+L=H^{\ell+o(1)}\),
(1) has a fixed power saving relative to
\({\cal K}H^\beta\) if
\[
       \ell+\tfrac12\max(\alpha-\alpha',1-2\alpha')
                       <3\beta/2-1
\]
with fixed slack. Here \(\sqrt{{\cal K}}\le{\cal K}\);
no extremizing assumption on a reduced stock is needed.
At equal scales \(\alpha=\alpha'\ge1/2\), the limiting
width threshold is \(\ell<1/8\), with the entire
opposite shore allowed. At equal \(\alpha<1/2\) it is
\(\ell<\alpha-3/8\).
For example, the unequal actual scales
\(\alpha=.10,\ \alpha'=.90,\ \ell=.50\) give exponent
\(.741666\ldots\) when evaluating at \(\beta=3/4\),
and leave a strict relative margin for nearby smaller
\(\beta\). The allowed window is then narrow relative
to the actual \(B=H^{.90}\) scale, despite its large
absolute width.

At balanced mark heights the result genuinely need not
have a second close direction. An exact finite check is
\(H=8192,y=47\) with
\[
  (x,x',z,z')=(7533,5635,6859,4961),\qquad h=674,\ k=1898 .
\]
The factors are respectively \(3^5\!\cdot31,\ 5\cdot7^2\!\cdot23,\
19^3,\ 11^2\!\cdot41\). The deterministic increasing-prime
prefixes crossing \(\sqrt H\) are \((243,245,361,121)\).
The first-shore distance is 2, the second 240, and the
mixed determinant is \(243\cdot121-245\cdot361=-59042\).
All six pair gcds and the odd [fourth-power common content](polylog-friable-energy-radius-fourth-content.md#3-exact-compatibility-with-the-older-square-content)
are 1. This is neither a two-shore near-mark example
nor a small mixed-determinant example. It verifies a
nonempty subregion, not concentration in any one
predicted family.

Unlike the [two-direction window](polylog-friable-energy-two-factor-directions.md)
and [mutual Farey sector](polylog-friable-energy-mutual-farey-separation.md),
(1) does not need closeness on the other shore or a
small determinant between the two directions. The use
of the actual unrestricted other-shore energy is why
the conclusion is relative. No narrow menu for the
general high-energy words has been deduced.

## 3. A first-book predictor that can depend on the actual gap

There is a different positive receiver which allows dependence
on the *first* exposed genuine book \((x,z)\), hence on its
actual \(h=x-z\). Prescribe a menu \(\mathcal J(h,x)\) of
at most \(M\) actual smooth \(a'\asymp B\)'s for each first
book, independently of the hidden second book
\((x',z')=(a'u',a'u'-h)\). Suppose any fixed true
\((h,a')\) appears in at most \(K_0\) such first menus.
The resulting count has the bound
\[
 H^{2/3+o(1)}M+
 H^{1/3+o(1)}\sqrt{M K_0}
            \left({\cal K}H^\beta B^{(1/3-\beta)/2}\right)^{1/2}.
                                                               \tag{4}
\]
In particular there is no projected diagonal in the second
term. This form uses the genuine double-sided stock, not
a count of second marks detached from the actual \(h\).

Indeed let \(n(h,a')\) count actual first books that list
\(a'\), and let \(U(h,a')\) count true second books with
that same \(h\) and genuine \(a'\), allowing all real
\(y\)-smooth cofactors \(u'\le H/a'\) and requiring
\(a'u'-h\) to be an actual smooth root at height \(H\).
Then \(\sum n\le M N_H^2,\ \sum n^2\le K_0 M N_H^2\).
Use \(U\le1+\sqrt{U(U-1)}\) before Cauchy. The first
term is exactly the cost of at most one second book per
address counted in the first menus. To bound the factorial
term, enlarge positively to all physical \(h\)'s and
transpose two *distinct* second books at fixed \(a',h\).
Their actual cofactor difference \(t\ne0\) and physical
difference \(a't\) give
\[
 \sum_{h,a'}U(h,a')(U(h,a')-1)
 \ \le\ \sum_{a'\asymp B}\sum_{t\ne0}
                    r_{H/a'}(t)\,r_H(a't).
\]
With the full original smooth stocks this is an equality.
The actual diagonal \(t=0\) would have forced the two
second books to be identical, so it is already removed.
Cauchy, the frozen true \(H/a'\) envelope and divisor
recovery from the real nonzero \(a't\) bound this sum by
\[
 H^{o(1)}
 \left(\sum_{a'\asymp B}E(H/a')\,E(H)\right)^{1/2}
 \ll H^{o(1)}{\cal K}H^\beta B^{(1/3-\beta)/2}.
\]
This establishes (4) without summing an arbitrary second
label on a zero difference.

As a concrete continuous predictor, let the allowed \(a'\)
be in a preassigned width-\(L\) interval centered at
\(f_h(x)\). If the set of \(x\) mapping into any such
interval is itself contained in an interval of width
\(O(HL/B)\), then the genuine smooth short-interval cap
gives \(M\ll H^{o(1)}(1+L)^{1/3}\) and
\(K_0\ll H^{o(1)}(1+HL/B)^{1/3}\): at a fixed \(h\),
\(x\) forces \(z=x-h\). For example an inverse Lipschitz
bound at scale \(H/B\) suffices; monotonicity alone does
not imply this preimage length.

There is also a wholly arithmetic predictor with the
same degrees. Choose a genuine prefix \(b(z)\asymp B\)
of each already exposed smooth \(z=x-h\), and center
the allowed \(a'\) near \(b(z)\). For fixed \((h,a')\)
first choose actual \(b(z)\) in a width-\(O(L)\) real
smooth interval, then its genuine cofactor up to
\(H/B\); each such \(z\) fixes \(x\). This likewise yields
\[
     M\ll H^{o(1)}(1+L)^{1/3},\qquad
     K_0\ll H^{o(1)}(1+L)^{1/3}(H/B)^{1/3}.
\]
The mark is taken from the first book, not from
the unknown second one; no continuity of the prime
prefix rule is required.

At \(B=H^{.90},L=H^{.19}\) and limiting \(\beta=3/4\),
the exponents in (4) at \({\cal K}=1\) are \(.73\)
and \(.694583\ldots\), with fixed relative margins
also at \(\beta=.7498\). At that latter \(\beta\) this
scale \(B\) permits any fixed width exponent strictly
below \(.2494=3\beta-2\) by (4).
At \(B=H^{.75},L=H^{.22}\) the arithmetic predictor
also pays, with exponents \(.74\) and
\(.745208\ldots\) at limiting \(\beta=3/4\).

For a finite arithmetic example in the true dyad
\([4096,8192]\), \(y=47\), take
\((x,x',z,z')=(4370,4096,7203,6929)\).
The across-shore prime supports are disjoint, \(h=-2833\),
\(k=274\), and the fourth-power common content is 1.
The first book's \(z=3\cdot7^4\) has prescribed
increasing-prime prefix \(b(z)=1029\) at scale
\(8192^{.75}\), and the true \(x'=2^{12}\) has
\(a'=1024\). A length-six lower window from \(b(z)\)
includes it, while the physical difference of those
two roots is 3107. This illustrates prediction of
a genuine mark, not prediction of a short physical
root displacement. The sample and the budget in (4)
do not force most original words to match any such
predictor.

## 4. Arbitrary small menus and the actual row head

The reverse-degree hypothesis in §3 is unnecessary if both factors are
split into their diagonal and strict factorial parts. Keep the same
actual books, signs, frozen palette and energy envelope
\(\mathscr E_H=\mathcal K H^\beta\) as in §3. At each first book
\((h,x)\), prescribe a list \(\mathcal J(h,x)\) of at most \(M\) actual
smooth prefixes \(a'\asymp B\). It may use the complete actual row or the
entire stock, but its choice cannot be made anew upon selecting the
particular second book being matched. Write \(n(h,a')\) for the number
of first books listing \(a'\), and \(U(h,a')\) for the number of actual
second books with this prefix. For an upper bound, \(U\) may include
every actual second book with \(a'\mid x'\), even if the original count
uses a canonical prefix.

For nonnegative integer counts one has
\[
 nU\le n+U+\sqrt{n(n-1)\,U(U-1)}.
\]
If either factor is zero or one, the linear terms suffice. Otherwise
\(nU-n-U\le(n-1)(U-1)\le\sqrt{n(n-1)U(U-1)}\).
The linear terms sum to at most \(M N_H^2\) and \(H^{o(1)}N_H^2\),
respectively. In the second sum a true second book fixes \(h\), and its
prefix must be a divisor of its true \(x'\), so there is no extra
payment for the entire prefix menu. Distinct first books on the same
true \(h\) share at most \(M\) listed prefixes:
\[
 \sum_{h,a'}n(h,a')(n(h,a')-1)\le M E(H).
\]
On the second side the transpose is the one in §3:
\[
 \begin{split}
 \sum_{h,a'}U(h,a')(U(h,a')-1)
 &\le\sum_{a'\asymp B}\sum_{t\ne0}r_{H/a'}(t)r_H(a't)\\
 &\ll H^{o(1)}\mathscr E_H B^{(1/3-\beta)/2}.
 \end{split}
\]
Indeed distinct books in one \(h,a'\) cell have different upper
cofactors and \(t\ne0\); the two lower roots are at the true gap
\(a't\). After Cauchy the first square sum is
\(\ll H^{o(1)}\mathscr E_H B^{1/3-\beta}\), and the other is
\(\ll H^{o(1)}E(H)\) by recovering \(a'\) as a divisor of the nonzero
physical gap \(a't\). This is one Cauchy over the full row and prefix
index; neither count is replaced by an independently invented stock.

Consequently the total of the actual matches satisfies
\[
 \boxed{\quad H^{o(1)}
 \left[H^{2/3}(M+1)+\mathscr E_H\sqrt M\,B^{(1/3-\beta)/4}\right].\quad} \tag{5}
\]
For \(B=H^\alpha\) and \(M\le H^{\mu+o(1)}\), both terms have a
fixed relative power saving whenever
\[
 \mu<\min\{\beta-2/3,\ \alpha(\beta-1/3)/2\}.
\]
A preassigned width-\(L\) interval is a special case with
\(M\ll H^{o(1)}(1+L)^{1/3}\), by the translated smooth-stock bound
used in §1. For example, \(\beta=.7498\) and \(\alpha\ge .4\) allow
a width exponent strictly below \(.2494\). Neither an inverse-degree
bound nor use of the left book's lower root is needed for (5).

An extra first-book bound is available for a window of width \(L\)
centered at \(b(z)\), a deterministic genuine \(B\)-scale prefix of
the first lower root. Two different first books with a shared listed
label have \(b(z),b(z_1)\) within \(O(L)\) and share at most
\(H^{o(1)}(1+L)^{1/3}\) labels. Their nonzero physical difference
\(z-z_1=x-x_1\) is therefore in the one-shore window of §1, with the
other two actual roots retained. Thus the first factorial sum also
has upper bound
\[
 H^{1/3+o(1)}\sqrt{E(H)}(1+L)^{2/3}(1+H/B^2)^{1/6}.
\]
One may take the smaller of this and \(M E(H)\). This identity of the
true first-book constraint is not an additional generic
equal-scale window exponent beyond (5).

**Actual row heads.** Assign a single deterministic true prefix to
each actual second book, and choose for each \(h\) its \(M\) largest
occupied prefix cells, using fixed tie-breaking. Prescribe *that same
list* to all first books on the row. This uses actual full-row
statistics, but never chooses a new list for an individual second
book. The head is paid by (5). In the remaining canonical inventory
every cell has at most \(r_H(h)/(M+1)\) books. No upper bound for the
full remainder follows merely from this assertion.

**Two endpoint labels and the remaining gap.** The same proof works
for a canonical pair of labels \((p,q)\) with \(q\mid x'\) and
\(p\mid z'\), \((p,q)=1\), and \(p,q\) in fixed short ranges at scales
\(P,Q\) (polylogarithmic overshoot is allowed). Now an actual book
pays at most its two divisor counts in \(\sum U\). The strict
factorial second moment is the double-cofactor transpose: for two
different books on the same \(h,p,q\), the common physical gap is
\(pqt\ne0\), and their two actual cofactor gaps are \(pt\) and \(qt\).
Cauchy in the common \(t\) and then divisor recovery in the two
cofactor gap sums give
\[
 \sum U(U-1)\ll H^{o(1)}\mathscr E_H(PQ)^{(1/3-\beta)/2};
\]
the double-cofactor bound, retaining only the strict physical term.
Thus \(PQ\) replaces \(B\) in (5).

For clarity, applying physical Cauchy on the remaining **canonical**
mark cells alone still has a gap. Their ordinary square sum is at
most \(E(H)/(M+1)\), but the unrestricted opposite rows incur a copy
of \(E(H)\) for each mark pair, a menu of size
\(H^{o(1)}(PQ)^{1/3}\). At \(P=Q=H^{.01}\), the head allows
\(\mu<.0041667\ldots\) in the limit \(\beta\uparrow3/4\) (at
\(\beta=.7498\), \(\mu<.0041647\ldots\)); this particular tail argument
would need \(\mu>.0066667\ldots\). The gap in the label exponent is
about \(.00250\). Taking a minimum with the old factorial estimate
does not multiply two independent improvements. Moreover the
existing three-way CRT moment includes divisor labels of nonzero
*cofactor gaps*, not just endpoint prefixes, and the singleton
reduction requires a strict nonzero within-cell pair that small
occupancy cannot force. Neither unsettled term is paid by (5).
