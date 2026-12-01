# A01 checkpoint — rich-fan color large sieve supplies the missing \(n\)

**CLAIM — PROVED vector inequalities.**

On a generic rich outer triple fan with common inner vector \(V\):

### One first-prime coordinate
For each outer row \(i\),
\[
|\{V:p_i(V)=p\}|\le n^{1+o(1)}.
\]
Hence for arbitrary complex \(b_V\),
\[
\boxed{
\sum_p
\left|
\sum_{V:p_i(V)=p}b_V
\right|^2
\le
n^{1+o(1)}
\sum_V|b_V|^2.
}
\]
Against a fan of size \(n^{2-o(1)}\), this gains exactly one full factor \(n\) in energy — the factor missing from the local A01/A02 modular bounds.

### Three-prime code
The prime-triple fibre is \(M^{o(1)}\), so
\[
\boxed{
\sum_{\mathbf p}
\left|
\sum_{V:\mathbf p(V)=\mathbf p}b_V
\right|^2
\le
M^{o(1)}\sum_V|b_V|^2.
}
\]

### Two-resultant code
The exact \((D_{01},D_{02})\) fibre is at most \(6\), so
\[
\boxed{
\sum_{\mathbf d}
\left|
\sum_{V:\mathbf D(V)=\mathbf d}b_V
\right|^2
\le
6\sum_V|b_V|^2.
}
\]

**IMPACT.** The required signed saving already exists on the shared-root fan.  The remaining blocker is purely the **colored-collision -> shared-root fan transfer while preserving complex weights**.

**NEXT.** Rewrite the global same-\((p,t)\) collision form by inner pair vertices and extract the rich fan before taking absolute values.  Do not spend more effort improving the local one-prime character kernel.
