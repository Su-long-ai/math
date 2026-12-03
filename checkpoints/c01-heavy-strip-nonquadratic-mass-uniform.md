# C01 checkpoint — the quadratic character cannot dominate any physical root-private heavy strip

**Status: PROVED global pruning of the unique rooted-Paley rank-one character on the canonical CRT strip. Scalar eighth remains OPEN at nonquadratic complete-book strictness.**

On a synchronized root-private CRT strip of \(K\) leaves, let
\[
Q=\sum_e a_e^2
\]
be the genuine weighted ordered-pair \(\ell^2\) mass after the paid native axes are removed.

The fixed-score-shift matching theorem gives
\[
\boxed{
\mathcal V_{\rm np}
\ge
Q\left(1-\frac K{q-1}\right).
}
\tag{1}
\]

For every one prescribed multiplicative character, the same matching gives
\[
\boxed{
\mathcal V_\chi
\le
\frac K{q-1}Q.
}
\tag{2}
\]

The unique rooted-hyperbola rank-one exception is the quadratic character
\[
\chi_2.
\]

The book is globally root-private: its \(K\) leaves use \(4K\) distinct physical roots. Hence
\[
4K\le n.
\]
The second native prime is chosen from a root-scale bank contained in \([n,4n]\), so
\[
q\ge n.
\]

Therefore
\[
\boxed{
\frac K{q-1}\le\frac14+o(1).
}
\tag{3}
\]

Subtracting the quadratic contribution from the full nonprincipal lower,
\[
\begin{aligned}
\sum_{\substack{\chi\ne1\\\chi\ne\chi_2}}
\mathcal V_\chi
&=
\mathcal V_{\rm np}-\mathcal V_{\chi_2}\\
&\ge
Q\left(1-\frac{2K}{q-1}\right).
\end{aligned}
\]
Thus
\[
\boxed{
\sum_{\substack{\chi\ne1\\\chi\ne\chi_2}}
\mathcal V_\chi
\ge
(1/2-o(1))Q.
}
\tag{4}
\]

So on every physical canonical strip, at least a constant fraction of the genuine joint signed pair mass lies on **nonquadratic** characters, where the rooted native hyperbola kernel is the genuine \(\chi^2\)-Paley kernel rather than the rank-one \(J-I\) exception.

No strip-length threshold is needed.

More generally, any prescribed menu of \(B\) characters costs at most
\[
B\frac K{q-1}Q,
\]
so
\[
\boxed{
\mathcal V_{\rm outside\ menu}
\ge
Q\left(1-\frac{(B+1)K}{q-1}\right).
}
\tag{5}
\]
For the actual one-character exceptional menu \(B=1\), (4) is uniform.

---

## Consequence

The remaining complete-book strictness problem may be restricted to
\[
\boxed{\chi^2\ne1}
\]
at constant loss.

Hence a physical countermodel which saturates the pair-\(\ell^2\) critical line cannot hide exclusively in the quadratic rooted-Paley lane. It must realize critical synchronization simultaneously on genuinely oscillatory nonquadratic character channels.

This does not by itself give a saving on a sparse compressed Paley set: pointwise
\[
\|K_{\chi,E}\|\le\min\{|E|,\sqrt q\}
\]
is still critical when \(|E|\ll\sqrt q\).

The new averaged rooted-Paley fourth-trace theorem is the appropriate local input in that sparse regime; the unresolved step is the whole-book aggregation of those nonquadratic rooted cells.

No global STATUS.md / HANDOFF.md edit is made.
