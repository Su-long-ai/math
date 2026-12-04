# Exact two-pivot transport on an original asymmetric short box

**Literal same-carrier result.** In one true old short C4, look at
one of the two opposite transition pairs based at its original
matching, and at the two reverse-pivot transitions based at the
actual opposite matching. The product of their two literal
holonomies, evaluated at the **same original** prime \(p\mid t_0\),
has a genuine two-port formula on the same eight roots. Using
that formula before reading the second star gives a weighted
one-character \(L^4\) upper for \(U>n^{5/3+\eta}\), of size
\(n^{-1/8+o(1)}\) at the widest flat dyad. The true reverse
switch need not be divisible by \(p\); the result does not
mark it at a new prime. No positive-to-signed lower is inferred.

## 1. The exact reverse pivot and the four physical crossed chords

Keep the fixed physical left anchors \(r,s\) of the original
marked C4. Use the first opposite pairing \(02|13\);
the second follows by swapping true star order. Write the
old matching \(01|23\) vertex incidences as
\[
 A=(A_0,A_1,A_2,A_3)=(r,s,x,y)
\]
and the \(02|13\) incidences as
\[
 B=(B_0,B_1,B_2,B_3)=(z,u,w,v).
\]
The two same old star atoms are \((x;d_r=(z,w),d_s)\)
and \((y;e_r,e_s=(u,v))\). The initially inactive chords from
the last matching remain in the atoms and all old hollow
support tests. Put
\[
 \alpha_{ij}=f(A_j)-f(A_i),\quad
 \beta_{ij}=f(B_j)-f(B_i),\quad
 g_i=f(B_i)-f(A_i),\quad X_i=(A_i,B_i).
\]
The exact original forward increments are
\(\beta_{02}-\alpha_{02}=\beta_{13}-\alpha_{13}=t_0\).
The actual reverse increments are
\(\alpha_{01}-\beta_{01}=\alpha_{23}-\beta_{23}=t_1\).
In particular \(g_2-g_0=g_3-g_1=t_0\) and
\(g_0-g_1=t_1\). These are identities of exact true scores,
not new modular marks.

For convenience write \(\phi((a,b),(c,d))\) in the clean B09
convention of the
[all-prime theorem](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md).
Use exactly
\[
 H_{01}=
 \frac{\phi((A_0,A_2),(B_0,B_2))\phi((A_1,A_3),(B_1,B_3))}
 {\phi((A_0,A_2),(A_1,A_3))\phi((B_0,B_2),(B_1,B_3))},
\]
\[
 H_{10}=
 \frac{\phi((B_0,B_1),(A_0,A_1))\phi((B_2,B_3),(A_2,A_3))}
 {\phi((B_0,B_1),(B_2,B_3))\phi((A_0,A_1),(A_2,A_3))}.
\]
The notation labels pivot choice, not the two different
holonomies with a **fixed** pivot. In particular \(H_{10}\)
is not the original other marginal of the twelve-root C4.
It uses the same eight true roots already present in \(H_{01}\).

For four distinct live raw positions, direct transposition
and reversal give
\[
 \phi((a,b),(c,d))\phi((a,c),(b,d))
               =(f(c)-f(a))(f(b)-f(a)),
 \qquad
 \frac{\phi((b,a),(d,c))}{\phi((a,b),(c,d))}
               =\frac{f(d)-f(b)}{f(c)-f(a)}.              \tag{1}
\]
They follow by exchanging the ordinary and switched
determinants in the first formula, and negating both
determinants in the second. Apply (1) to the two horizontal
products and to the four actual vertical factors. This yields
exactly
\[
 H_{01}H_{10}
 =
 \frac{g_0^2g_1g_2\,\alpha_{13}\alpha_{23}}
 {\beta_{01}\beta_{02}\,
       \phi(X_0,X_2)\phi(X_1,X_3)\phi(X_0,X_1)\phi(X_2,X_3)}.
                                                              \tag{2}
\]
For example the first reverse vertical times \(\phi(X_0,X_1)\)
is \(-g_0\alpha_{01}\) (reversal accounts for the replacement of
\(\beta_{01}\) by \(\alpha_{01}\)); the other is
\(-g_2\alpha_{23}\). The two horizontal products are
\(\alpha_{01}\alpha_{02}\) and \(\beta_{01}\beta_{02}\).
Thus this is a product transport, not a reassociation of the
two forward old pairings or a new completion.

The old true star factors removed from (2) are
\(g_0^2 g_2/(\beta_{02}\phi(X_0,X_2))\) on the first star
and \(g_1\alpha_{13}/\phi(X_1,X_3)\) on the second.
The remaining kernel is
\[
 K(P,Q)=
       \frac{\alpha_{23}/\beta_{01}}
                      {\phi((r,z),(s,u))\phi((x,w),(y,v))}.
                                                              \tag{3}
\]
In its second \(\phi\) the true head factor is
\(\alpha_{23}=f(y)-f(x)\) and cancels **exactly**.
Writing \(N,B\) for the ordinary numerator and switched
denominator of \(\phi\), one obtains
\[
 K(P,Q)
   =\frac{ B_{\rm head} B_{\rm tail}}
          {h\,(f(u)-f(z))\,N_{\rm head} N_{\rm tail}},
 \qquad h=f(s)-f(r),                                      \tag{4}
\]
where “head” is \(((r,z),(s,u))\) and “tail” is
\(((x,w),(y,v))\). No fourth missing corner was inserted.

## 2. Native carrier and actual cleanup

At the original \(p\mid t_0\), the active true witness stars
can be indexed by \((z;x,w)\) and \((u;y,v)\), with
\[
 f(w)-f(x)=f(z)-f(r),\qquad f(v)-f(y)=f(u)-f(s)
                          \quad\bmod p.                 \tag{5}
\]
In the actual integer dictionaries the omitted constant in
each relation is the old \(t_0\). For fixed \(z\) and actual
anchor \(r\), the two true roots \(x,w\) have a prescribed
nonzero exact score difference. The same holds at \(u,s\).
Thus the axis change is divisor-thin within the original star
rows, not a claim that the new witness-head set is an
independently sampled support. Inactive selected witnesses still
have their old nonzero score and divisor multiplicity. In
particular the local degrees, true old max weight \(w_*\),
star sums \(W_A\), product square \(S=\sum_A W_A^2\)
and all full-support hole tests are exactly the original ones.

The reverse-pivot horizontal factors are already nonzero on
the original horizontal live chart by (1) and signed score
injectivity. The new potential zeros/poles of (4) come from
the two true projected raw pairs \((s,u)\) and \((y,v)\).
After fixing the first complete old transition, each specified
ordinary/switch bad factor is a nonzero bounded-degree
plane curve in one such pair. It gives \(O(n)\) actual pairs
using the injective root dictionary (including boundedly many
exceptional verticals). The other pair is then fixed up to
\(L^{O(1)}\) by its nonzero exact score from the original \(t_0\).
The complete old opposite-transition pair already determines
the original C4 up to \(L^{O(1)}\), so the new global deletion
costs just \(L^{O(1)}nUw_*^2\) under the old product envelope.
In particular no claim of simultaneous (unpaid) exact
principal constraints on the reverse-pivot graph is used.

## 3. Same weighted marginal bound for the product

Let \(a\ne0\) be a fixed integer and \(G_A\) a bounded-degree
nonzero rational forecast, fixed per original anchor pair
\(A=(r,s)\) before seeing the one native character. We can
test
\[
      \chi\big((H_{01}H_{10})^a G_A(t_1\bmod p)\big).
\]
Here \(t_1=h-(f(u)-f(z))\). For fixed old first star the
zeros and poles of \(G_A\) prescribe finitely many actual
\(u\)-scores and thus have \(L^{O(1)}\) second atoms per
value, with the same global deletion budget.

For clarity, the only geometric inputs required to apply
the [local-degree two-reference marginal ledger](https://github.com/Su-long-ai/math/blob/8bdfc47e4e288e7d4caca703e5e7f69a33ae589f/notes/support-b09-own-switch-rational-forecast.md)
are checked in the transported coordinates:

* On any two rich active projected curves (5), the literal first
  switch is
  \[
       B_{\rm head}=(s-r)Q(z,u)-(u-z)Q(r,s).
  \]
  This gives precisely the private mixed conic
  \(Q(z,u)=q(u-z)\), \(q=Q(r,s)/(s-r)\), in the
  **new true old witness axes**. The leading piece of
  \(N_{\rm head}\) is \(zu(z-u)\), so it cannot contain that
  conic's primitive directions at infinity.
  On the conic \(f(u)-f(z)=q(u-z)^2\), a nonconstant function
  since \(q\ne0\) and the conic is not a line. Thus neither
  its own extra denominator nor any fixed rational causal
  \(G_A(t_1)\) cancels the mixed divisor. The remaining
  \(N_{\rm tail},B_{\rm tail}\) are exactly the ordinary
  and switch factors on two participating genuine directed
  witness lanes in (5), with sign of \(d(c)\) reversed as
  needed. Their mix cannot cancel this divisor outside
  the same fixed projected-lane finite menus from the
  [all-coverage rich geometry](https://github.com/Su-long-ai/math/blob/366de739670e37c2aba3ccd91b6fe32d633a24e2/notes/support-b09-crossed-star-all-coverage-character.md#3-no-loss-of-the-conic-divisor-on-supplied-bounded-degree-curve-blocks).
  The sign of the true score does not change that
  branch-disjointness or the divergent opposite score
  argument. Roster degree and total error accounting
  use the original edges, just as before.
* For the dispersed target, freeze two legal first true active
  references and the **new** unread base \(u\). The forecast
  and source factors of (4) are now constants on the target
  directed score curve in \((y,v)\). One first reference's
  separate true tail switch cubic gives its own generic
  degree-eight divisor there; the other reference switch
  and the tail ordinary factors have bounded intersections
  with it. The two-reference relative function is therefore
  nonconstant at generic \(u\), with bounded fibres per
  relative value. Bounded exceptional \(u\)'s leave at most
  one-dimensional whole score curves, so the full active
  receiver is again a bounded-complexity curve union.
  Repeated actual source active slots are divisor-thin
  under (5); the inactive witness remains in every old atom.

The weighted proof therefore gives, with arbitrary original
static entry mask and both separate true star gauges,
\[
 \left\|\frac{\sup_{\rm vertex\ rotations}
                 |\mathrm{Cut}_\chi|}{S}\right\|_{L^4_\chi}
 \ll L^{O(1)}
 \left[(U/n)^{-1/8}
      +\left(\frac{nU w_*^2}{S}\right)^{1/8}
      +\frac{nU w_*^2}{S}\right].                         \tag{6}
\]
For the transpose of a dispersed block the two true lanes
exchange roles; one can use the literal inverse orientation
or \(t_1\mapsto-t_1\) in the bounded-degree rational list,
without altering an actual old weight. This is the same
weighted fourth proof, \(B_A=L^C\sqrt{d_r+d_s+U/n}\),
\(\sum_A B_A^2\ll L^{O(1)}nU\), plus two-reference
Haar and Hölder. It never completes late exact fibres.
For the original flat/raw lower the gain in (6) has a
positive fixed exponent throughout \(U\ge n^{5/3+\eta}\).

A signed application must **really** test this forward/reverse
product on the original opposite pair. The availability of the
reverse pivot as a combinatorial operation, or the fact that all
three true switched scalar levels are large, is not a positive
lower for this phase. Similarly \(p\mid t_0\) in (5) does not
authorize treating \(t_1\) as divisible by \(p\). With that
guardrail, the transport exposes a simultaneous two-pivot
observable that uses neither new roots nor a new sampled book.

[Rigorously replayed true regression](https://github.com/Su-long-ai/math/blob/47c96453aa4fca33fc2afb2806b4604e9f6f608a/experiments/check_support_b09_reverse_pivot_product.js):
at \(p=521,t_0=9899\), the original 27-root dictionary has 19
live ordered actual boxes and one true reverse-chart deletion.
Each accepted box verifies the exact two integer switch values
and (1)–(4) in native coordinates. Their reverse switches
need not be multiples of \(521\); the first is \(-196441\).
The true raw kernel uses all and only the selected eight roots.
