# A true mixed CRT path at the fifth-power threshold

The [prime-pair injective stride inverse](prime-pair-injective-stride-inverse.md)
gives independent light \(p\)- and \(q\)-stride banks at a common
exact level. Here a **single** four-root block has two \(p\)-stride
chords and a true \(q\)-contact between them, with its nonzero
integer subtotal supplied by four unrestricted actual roots.
The contact can close a CRT square, but it need not. This
follows from a different positive row bank, not by intersecting
the supports of two separately extracted families.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n\asymp\sqrt M\),
\(P\) a fixed integral cubic, \(F=F_A\), and
\(T=\int |F|^8\ge n^{5+\delta}\), with \(0<\delta<1/4\).
Use its injective one-sign depressed tail as in the
[target-scale stride argument](target-scale-prime-stride-inverse.md);
the finitely many initial roots cost \(O_{P,\eta}(M^\eta n^5)\).
Put \(P_0=n^{1/2+\delta/8}\) and use distinct primes \(p,q\asymp P_0\).
For pure cubes both may be required to be inert, \(2\bmod3\).

**Conclusion.** There are
\[
                    \gg \frac{T}{P_0(\log n)^2}            \tag{1}
\]
genuine ordered labelled scalar equalities with all eight roots
distinct. Each has an inner block
\[
              d=(P(x)-P(y))-(P(x')-P(y'))\ne0,
 \qquad x\equiv y\pmod p,\quad x'\equiv y'\pmod p,\quad
              x\equiv x'\pmod q ,
\]
and four actual outer roots giving the same signed subtotal
\(d\). The four inner roots lie in the same common actual
\(pq\)-injective retained set \(A_{p,q}\) and its light
\(p\)-residue classes. The two \(p\)-rows are distinct,
the p-chord lengths are private from \(q\), and the \(q\)-contact
length is private from \(p\). Every such tuple carries
\(O_\delta(1)\) possible ordered prime pairs, because one true
nonzero gap is divisible by \(p\) and one by \(q\); thus (1)
also holds up to constants if prime labels are forgotten.

For pure cubes at inert \(q\), one has the exact alternative:
* \(q\mid d\) if and only if \(y\equiv y'\pmod q\); in this
  case the inner block is a genuine four-vertex CRT square.
* Otherwise the four inner edges form an open three-transition
  CRT path, and \(q\nmid d\).

No assertion says that the independent outer block is itself a
\(q\)-stride block.

## 1. A nondegenerate positive row bank

Use \(A_{p,q}\) from the pair-injective inverse, with its exact
eighth-norm deletion. All but a vanishing fraction of prime
pairs may be used. For a fixed good pair write \(Z=A_{p,q}\),
\(z_x=e(\alpha P(x))\), and
\[
 S_r=\sum_{\substack{x\in Z\\x\equiv r\; (p)}} z_x,\qquad
 b_x=z_x\bigl(\overline{S_{x\bmod p}}-\overline{z_x}\bigr).
\]
The subtracted term excludes the actual repeated choice \(y=x\)
in each \(p\)-chord. In particular
\[
 \sum_{x\in Z}b_x=\sum_r |S_r|^2-|Z|
                      =U_{p;p,q}(\alpha),
\]
the signed actual nonzero \(p\)-stride bank. Now use Cauchy
on the other residue partition:
\[
 C_{p,q}(\alpha)=
     \sum_{s\bmod q}
       \left|\sum_{\substack{x\in Z\\x\equiv s\; (q)}} b_x\right|^2
          \ \ge\ |U_{p;p,q}(\alpha)|^2/q.                \tag{2}
\]
On a positive fraction of the exact \(T\)-mass the retained
norm comparison gives \(|F_Z|\ge |F|/2\) and
\(U_{p;p,q}\gg |F|^2/P_0\). As before the discarded low
sector \(|F|^2\ll P_0 n\) has \(O(M^\eta P_0^2n^4)=o(T)\)
mass. Multiplying (2) by the **unrestricted**
\(|F|^4\) and integrating gives
\[
             \int |F|^4 C_{p,q}\gg T/(p^2 q).
\]
The expansion has genuine \(p\)-chords
\((x,y),(x',y')\), the true \(q\)-contact \(x\equiv x'\),
and score inner \(P(x)-P(y)-P(x')+P(y')\).
The independent \(|F|^4\) supplies the exact opposite phase;
after reversing its sign conventions it represents the same
integer subtotal. There are no congruence-only score
completions in this integral. Summing over retained ordered
pairs gives the lower (1) before pruning.

## 2. Repeated top endpoint and exact zero subtotal

Write \(W_p\) for all nonzero true \(p\)-stride chords in \(A\),
\(D\ll M^\eta\) for the maximum lift of a nonzero score,
\(B_0=\lceil n^{1+\epsilon}/P_0\rceil\) for the light
class cap (take \(\epsilon=\delta/100\)), and
\[
        B=\int |F|^4\ll M^\eta n^2,\qquad
        T_6=\int |F|^6\le \sqrt{BT}.
\]
Every actual nonzero ordinary gap has \(O_\delta(1)\) prime
divisors in the band, so \(\sum_p W_p\ll n^2\).

The repeated-top terms \(x=x'\) in \(C_{p,q}\) expand
\(\sum_{x\in Z}|S_{x\bmod p}-z_x|^2\). Their Fourier
coefficients are nonnegative and dominated by \(B_0\) times
the original light one-chord bank plus its \(n\)-sized zero
coefficient: at a fixed ordered \((y,y')\) there are at
most \(B_0\) choices of their common actual pivot \(x\)
in the \(p\)-row. This is coefficientwise domination, not
a pointwise inequality for arbitrary Fourier subfamilies.
Since \(|F|^4\) likewise has nonnegative coefficients,
summing the nonzero marked score over \(p\) costs at most
\(O(T_6)\); each true nonzero contributing chord has only
boundedly many prime labels. There are \(O(P_0)\) choices
of \(q\). The aggregate repeated-top contribution is
therefore at most
\[
 O\bigl(B_0P_0 T_6+B_0P_0^2 n B\bigr)
   \ll M^\eta\bigl(n^{2+\epsilon}\sqrt T+
                           P_0 n^{4+\epsilon}\bigr).
\]
Both terms are \(o(T/(P_0(\log n)^2))\) by the stated
threshold: their strict exponent margins before the small
losses are \(3\delta/8\) and \(3\delta/4\), respectively.
Once \(x\ne x'\), true \(pq\)-injectivity implies their
\(p\)-rows are distinct. Hence all four inner endpoints are
different; the same-row mates \(y,y'\) were already forced
nonidentical to their respective top roots.

If the actual inner subtotal is zero, choose the first
\(p\)-chord, then its companion with the same nonzero score
in at most \(D\) ways. The remaining \(q\)-contact has
\(x-x'\ne0\), so only boundedly many \(q\)'s are possible.
Over primes there are \(O(D\sum W_p)\ll M^\eta n^2\)
such inner choices. Multiplying by the outer zero coefficient
\(B\) gives \(O(M^\eta n^4)\), again below (1).

## 3. All outer and cross repeats

Given a first actual nonzero \(q\)-contact \((x,x')\)
there are at most \(B_0^2\) lifts to a pair of \(p\)-row
mates \((y,y')\). Thus the total raw number of distinct-top
inner paths over prime pairs is at most
\[
     B_0^2\, O(P_0)\sum_q W_q
                         \ll n^{4+2\epsilon}/P_0 .
\]
For a fixed nonzero inner subtotal, an outer block with an
internal repeated root costs \(O(M^\eta n)\) lifts. For
opposite-sign repeats choose their shared root and then a
nonzero prescribed binary difference. For same-sign repeats
choose their shared root and complete a prescribed binary
sum. On the fixed one-sign depressed tail a binary sum is
a nonzero target in depressed coordinates; factor its two
cubic terms by their ordinary sum and solve the remaining
quadratic. The same \(O(M^\eta n)\) bound holds if any of
the four inner roots is duplicated in the outer block:
pin that slot, choose a singleton of the opposite sign,
and complete a prescribed binary difference. A zero
difference is possible for at most one singleton by score
injectivity and costs only \(O(n)\). The finite list of
repeat positions has total weight
\(O(M^\eta n^{5+2\epsilon}/P_0)\), negligible in (1).
This proves the all-eight-distinct assertion.

The proof also permits independent scales \(p\asymp n^a\),
\(q\asymp n^b\) with fixed positive \(a,b\),
\(a+b>1\) (common pair-injectivity deletion), and
\(a,b<1/2+\delta/2\), with strict margins in the losses.
The aggregate lower is still \(T/(n^a(\log n)^2)\).
Indeed the low-sector requirement is \(n^{2a}n^4=o(T)\);
the repeated-top bounds have ratios at most
\(M^\eta n^{2+\epsilon+b}/\sqrt T\) and
\(M^\eta n^{4+\epsilon+a+b}/T\). Both tend to zero here.
The \(p\)-degree cap is taken at the \(p\) scale; no
same-prime normalization across both scales is assumed.

## 4. Actual resultant shape and remaining upper

In the original two-plus/two-minus order \((x,y';y,x')\)
the true four-point resultant is
\[
                R=(x-y)(y'-x')(x-x')(y'-y).
\]
Its first two factors are divisible by \(p\) but not \(q\);
the third is divisible by \(q\) but not \(p\).
If \(q\) is inert for the pure cube,
\[
   d\bmod q=P(y')-P(y)\bmod q ,
\]
so \(q\mid d\) is equivalent to fourth-contact closure.
In the closed case \(p^2q^2\mid R\), and \(pq\) divides the
inner ordinary and square defects as well as its cubic
subtotal: on each residue axis an opposite-sign pairing
matches term by term. In the open case \(p^2q\mid R\), \(q\nmid d\) and \(q\nmid H\),
where \(H=x-y-x'+y'\) is the true inner ordinary defect.
Exactly one of the four raw factors of \(R\) is divisible by
\(q\); its \(q\)-adic valuation need not be one. The extra prime
is genuinely supplied by the true top contact, not by the exact
subtotal.

The argument has not separated these two cases quantitatively.
For example the raw closed-square count is \(O(n^3)\)
up to small factors after summing \(p,q\): at each pair
choose one edge, then two light neighbours, and use the
injective cell for the fourth edge. Combining this alone
with the unrestricted score-fibre cap \(O(M^\eta n^2)\)
misses (1). Requiring the outer block to be an independent
\(q\)-stride block inside (2) also does not follow from this
proof: the extra \(1/q\) in the lower makes the exact
zero-subtotal diagonal too large in the direct positive test.

## 5. Full public predicate and the off-diagonal resultant

The same lower bound (1) survives imposing the full
[public predicate](exact-cubic-cut-and-complement.md), a nonzero
inner ordinary defect \(H\), and unequal nonzero actual
resultants \(R\ne R'\). Here \(R'\) is the ordinary four-point
resultant of the actual outer block; reversal of all its signs
does not change it. It is essential not to subtract the whole
general \(M^\eta n^5\) public complement from (1).
The following upper budgets instead exploit the raw
\(O(n^{4+2\epsilon}/P_0)\) inner path count of §3.

* **The inner ordinary zero branch.** If \(H=0\), the two
  \(p\)-chords have the same signed length \(h=x-y=x'-y'\);
  hence \(y-y'=x-x'\), giving the second \(q\)-contact and
  \(pq\mid d\) for any \(P\). For the cubic with leading
  coefficients \(a,b\) in degrees three and two, respectively,
  \[
             d=h(y-y')\bigl(3a(y+y'+h)+2b\bigr).
  \]
  Since \(d\ne0\), its signed divisors \(h,y-y'\) give
  divisor-many possibilities and determine the two actual
  bases by linear equations. Thus for each exact \(d\ne0\)
  there are at most \(M^\eta\) such inner blocks. There are
  only boundedly many choices of \(p,q\) dividing \(d\)
  in the specified bands. Multiplying by the unrestricted
  \(R_{\rm out}(d)\) and summing gives \(O(M^\eta n^4)\)
  since \(\sum_d R_{\rm out}(d)\le n^4\).

* **The whole ordinary defect.** Fix the actual inner path,
  including its \(d,H\). Vanishing of the whole ordinary
  defect pins both the scalar and ordinary labels of the
  outer block. Choose one outer endpoint, in at most \(n\)
  ways. The three other signed roots then have fixed ordinary
  sum and fixed signed cubic score. In integral depressed
  coordinates these determine their signed pure cube sum:
  the linear correction is known from the signed ordinary
  sum. The identity
  \[
                (a+b+c)^3-a^3-b^3-c^3
                       =3(a+b)(b+c)(c+a)
  \]
  determines a nonzero signed product. The factors cannot
  vanish on the one-sign depressed tail with opposite-sign
  roots distinct. Divisor enumeration determines the three
  pair sums and hence the actual triple in \(M^\eta\) ways.
  The linear change of original to depressed coordinates
  is injective and the shift caused by a given sign count
  is fixed. Thus this exclusion has \(O(M^\eta n)\) outer
  completions per actual inner path.

* **A specified opposite \(2+2\) ordinary comparison.**
  Let \(m\) be the number of its four marked slots in the
  outer block, using signs in the original full equality.
  For \(m=0\) the inner ordinary defect is zero, already
  removed. For \(m=1\) the comparison pins that one outer
  root; choose one remaining outer slot and complete the
  remaining nonzero binary score. For \(m=2\) choose one
  of the two marked outer roots and determine the other by
  the ordinary equation; again complete the remaining
  prescribed binary score. For \(m=3\) choose the unmarked
  outer slot. The other three then have specified signed
  ordinary sum and actual scalar score, and the same
  nonzero signed triple factorization applies. For \(m=4\)
  the outer ordinary defect is zero, so the fixed-score,
  fixed-ordinary argument in the preceding item applies.
  All binary completions here are either an opposite-sign
  nonzero difference, by distinctness and injectivity,
  or a nonzero depressed same-sign sum on the chosen tail.
  Thus every prescribed comparison costs \(O(M^\eta n)\)
  per actual inner path.

* **A specified opposite \(2+2\) square comparison.**
  Globally fix its two positive roots and choose the two
  negative ones by the divisor-scale representation count
  for their prescribed positive sum of squares. Among the
  other four slots choose one actual root of each sign,
  then use the prescribed nonzero opposite-sign score
  difference for the remaining pair. This absolute count
  is \(O(M^\eta n^4)\), as in the public complement lemma.
  Each actual marked tuple has only boundedly many prime
  labels from its nonzero \(p\)-gap and \(q\)-contact gap,
  irrespective of whether \(q\mid d\).

* **A representable distinguished positive triple.**
  The triple contains one or two outer positives, since the
  inner and outer blocks have two roots in each sign. If
  it contains just one outer positive \(w\), the two inner
  scores are known and \(P(z)-P(w)\) must equal their
  nonzero sum for some integer \(z\in[1,M]\). This fixes
  \((z,w)\) in divisor-many ways even though \(z\) need
  not belong to \(A\). The other three outer slots have
  \(O(M^\eta n)\) completions by the pinned-root argument
  in §3. If it contains both outer positives, choose one
  in \(n\) ways and use its score plus the known inner
  positive score to prescribe the nonzero difference
  between \(P(z)\) and the other outer positive score.
  After this divisor-scale completion, the two remaining
  outer slots have the same negative sign; their prescribed
  binary \(P\)-sum has divisor-many lifts on the tail.
  The positive-side \(P\)-scores have one nonzero sign, so
  neither prescribed difference at the \(z\)-step is zero.
  Thus again there are \(O(M^\eta n)\) excluded outer
  blocks per actual inner path. The argument applies to
  any specified positive triple.

* **The equal-resultant diagonal.** All eight roots are
  already distinct, so both ordinary resultants are
  nonzero. The [fixed-resultant fibre bound](fixed-resultant-shapes.md)
  gives an absolute \(O(M^\eta n^4)\) count for exact common
  scalar level and \(R=R'\), valid for the fixed cubic.
  The same bounded actual \(p,q\)-label multiplicity applies.
  This is the true resultant equality, not any modular
  correlation alias.

The \(O(M^\eta n)\) budgets times the raw path count give
\(O(M^\eta n^{5+2\epsilon}/P_0)\) in the aggregate. The
other exclusions total \(O(M^\eta n^4)\), and finite unions
of the marked positions change only constants. Both are
negligible in (1). In the balanced bands one may additionally
remove any at most \(K=n^{1/2+\delta/2}\) prescribed exact
outer resultant values per actual inner block (and its
bounded prime labels), or remove
\(\min(|R|,|R'|)/\gcd(|R|,|R'|)\le K\).
The same fixed-resultant note bounds either by
\(O(M^\eta K n^4)=o(T/(P_0(\log n)^2))\).
None of these cuts asserts which of the open or closed
inner branches has the remaining mass.

[Finite exact checks](../experiments/mixed_crt_path_checks.py)
exercise the genuine open and closed configurations and expand
the positive bank with its actual endpoints. The four integer
divisibility identities for the local path and square also
compile in [Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).
For an independent consequence of this lower bound on
two genuine paths at many exact levels, see
[the short Cauchy transfer](popular-exact-levels-of-mixed-crt-paths.md).
